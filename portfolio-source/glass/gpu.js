import { vertex, fragment } from './shaders/material.js';
import { forms } from './options.js';

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('Could not allocate glass shader.');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  const message = gl.getShaderInfoLog(shader);
  gl.deleteShader(shader);
  throw new Error(`Glass shader failed to compile: ${message}`);
}

function link(gl) {
  const program = gl.createProgram();
  if (!program) throw new Error('Could not allocate glass program.');
  const shaders = [];
  try {
    shaders.push(compile(gl, gl.VERTEX_SHADER, vertex));
    shaders.push(compile(gl, gl.FRAGMENT_SHADER, fragment));
    for (const shader of shaders) gl.attachShader(program, shader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(`Glass program failed to link: ${gl.getProgramInfoLog(program)}`);
    return program;
  } catch (error) {
    gl.deleteProgram(program);
    throw error;
  } finally {
    for (const shader of shaders) gl.deleteShader(shader);
  }
}

function makeTexture(gl, source) {
  const texture = gl.createTexture();
  if (!texture) throw new Error('Could not allocate backdrop texture.');
  try {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    for (const edge of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, edge, gl.CLAMP_TO_EDGE);
    for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    if (source) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    const error = gl.getError();
    if (error !== gl.NO_ERROR) throw new Error(`Backdrop upload failed (WebGL error ${error}).`);
    return texture;
  } catch (error) {
    gl.deleteTexture(texture);
    throw error;
  }
}

export function pipeline(gl, source) {
  const program = link(gl);
  const names = ['Size','View','Time','Ior','Dispersion','Iridescence','ImageAspect','Palette','Form','HasImage','Image','FieldLines','Magnet','Pull','Analyzer','Grating'];
  const u = Object.fromEntries(names.map(key => [key, gl.getUniformLocation(program, `u${key}`)]));
  let texture;
  try { texture = makeTexture(gl, source); }
  catch (error) { gl.deleteProgram(program); throw error; }
  return {
    setBackdrop(image) {
      const next = makeTexture(gl, image);
      gl.deleteTexture(texture);
      texture = next;
    },
    draw(options, time, aspect, magnet, colors) {
      const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
      gl.viewport(0, 0, w, h);
      gl.useProgram(program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(u.Image, 0);
      gl.uniform1f(u.ImageAspect, aspect);
      gl.uniform1i(u.HasImage, aspect > 0);
      gl.uniform1i(u.FieldLines, options.fieldLines);
      gl.uniform2f(u.Size, w, h);
      gl.uniform2f(u.View, options.yaw, options.pitch);
      gl.uniform1f(u.Time, time);
      if (magnet) {
        gl.uniform4fv(u.Magnet, magnet);
        gl.uniform1f(u.Pull, options.pull);
      }
      gl.uniform1f(u.Ior, options.ior);
      gl.uniform1f(u.Dispersion, options.dispersion);
      gl.uniform1f(u.Iridescence, options.iridescence);
      gl.uniform1i(u.Form, forms.indexOf(options.form));
      gl.uniform3fv(u.Palette, colors);
      gl.uniform1f(u.Analyzer, options.analyzer);
      gl.uniform1f(u.Grating, options.grating);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() { gl.deleteTexture(texture); gl.deleteProgram(program); }
  };
}
