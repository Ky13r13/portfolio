import { surface } from './surface.js';
import { studio } from './studio.js';
import { electricField } from './electric-field.js';
import { magneticGlass } from './magnetic-glass.js';
import { spectrum } from './spectrum.js';
import { water } from './water.js';
import { optics } from './optics.js';

export const vertex = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(2.0*p-1.0,0,1);
}`;

export const fragment = `#version 300 es
precision highp float;
uniform vec2 uSize, uView;
uniform vec4 uMagnet;
uniform float uPull;
uniform float uTime, uIor, uDispersion, uIridescence, uImageAspect, uAnalyzer, uGrating;
uniform int uForm;
uniform vec3 uPalette[3];
uniform bool uHasImage, uFieldLines;
uniform sampler2D uImage;
out vec4 pixel;
${surface}
${electricField}
${studio}
${optics}
${magneticGlass}
${spectrum}
${water}
vec3 transport(vec3 entry, vec3 n, vec3 incoming, float index, vec3 reflected) {
  vec3 front = surfaceReflectance(-dot(incoming,n), 1.0, index, pose * entry, uIridescence);
  vec3 result = front*reflected;
  vec3 throughput = 1.0-front;
  vec3 dir = refract(incoming,n,1.0/index);
  vec3 origin = entry - 0.005*n;
  for (int bounce=0; bounce<3; ++bounce) {
    vec3 hit;
    if (!boundary(origin,dir,-1.0,3.6,hit)) break;
    vec3 inward = -normalAt(hit);
    vec3 r = surfaceReflectance(-dot(inward,dir), index, 1.0, pose * hit, uIridescence);
    if (any(lessThan(r, vec3(1.0)))) result += throughput*(1.0-r)*environment(hit,refract(dir,inward,index));
    throughput *= r;
    if (all(lessThan(throughput, vec3(0.012)))) break;
    dir = reflect(dir,inward);
    origin = hit+0.005*inward;
  }
  return result;
}
void main() {
  vec2 uv = gl_FragCoord.xy/uSize;
  vec2 xy = (2.0*uv-1.0)*vec2(uSize.x/uSize.y,1)*framing();
  if (uForm >= 3) {
    vec3 film = uForm == 3 ? magneticFilm(uv, xy) : uForm == 4 ? spectrumFilm(uv, xy) : waterScene(uv);
    pixel = vec4(pow(max(film, 0.0), vec3(1.0 / 2.2)), 1);
    return;
  }
  vec3 color = backplate(uv);
  const vec3 ray = vec3(0,0,-1);
  float bound = 1.62*1.62-dot(xy,xy);
  if (bound > 0.0) {
    prepareSurface();
    vec3 hit;
    if (boundary(vec3(xy,sqrt(bound)),ray,1.0,2.0*sqrt(bound),hit)) {
      vec3 normal = normalAt(hit);
      vec3 reflected = environment(hit,reflect(ray,normal));
      color = transport(hit,normal,ray,uIor,reflected);
      if (uDispersion > 0.0) {
        color.r = transport(hit,normal,ray,uIor-0.5*uDispersion,reflected).r;
        color.b = transport(hit,normal,ray,uIor+0.5*uDispersion,reflected).b;
      }
    }
  }
  pixel = vec4(pow(max(color,0.0),vec3(1.0/2.2)),1);
}`;
