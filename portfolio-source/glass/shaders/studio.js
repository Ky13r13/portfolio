export const studio = /* glsl */ `
// Backplate in display space. The same plane is sampled by direct and bent rays.
vec3 paper(vec2 uv) {
  vec2 p = uv-0.5;
  p.x *= uSize.x/uSize.y;
  vec3 base = uPalette[0], cool = uPalette[1], warm = uPalette[2];
  float sweep = p.y+0.27*sin(2.8*p.x+0.8)-0.30*p.x;
  vec3 c = mix(base, cool, 0.91*exp(-5.0*abs(sweep+0.23)));
  c = mix(c,warm,0.94*exp(-2.4*length(p-vec2(.40,.34))));
  c += 0.068*exp(-20.*abs(sweep-0.07));
  if (uForm == 3) {
    // A ribbon of light on the studio wall gives the film something to bend.
    float ribbon = p.y - 0.25*sin(3.4*p.x - 0.55) - 0.15*p.x;
    c = mix(c, 0.55*cool, 0.58*exp(-12.0*abs(ribbon + 0.085)));
    c = mix(c, warm, 0.74*exp(-7.0*abs(ribbon - 0.13)));
    c += 0.14*exp(-20.0*abs(ribbon));
  }
  return pow(c,vec3(2.2));
}
vec3 backdropColor(vec2 uv) {
  if (!uHasImage) return paper(uv);
  float ratio = (uSize.x/uSize.y)/uImageAspect;
  vec2 cover = vec2(min(1.0,ratio),min(1.0,1.0/ratio));
  return pow(texture(uImage, (uv-0.5)*cover+0.5).rgb,vec3(2.2));
}
float framing() { return 1.44*max(1.0,uSize.y/uSize.x); }
vec3 backplate(vec2 uv) {
  vec3 color = backdropColor(uv);
  if (!uFieldLines) return color;
  float pixelSize = 2.0 * framing() / uSize.y;
  return fieldDiagram(color, (uv - 0.5) * uSize * pixelSize, pixelSize);
}
vec3 environment(vec3 p, vec3 dir) {
  if (dir.z < -0.001) {
    vec2 point = p.xy + dir.xy*((-2.5-p.z)/dir.z);
    vec2 uv = 0.5 + point/(2.0*framing()*vec2(uSize.x/uSize.y,1));
    return backplate(uv);
  }
  // Broad studio cards and a narrow strip light give the transparent rim definition.
  vec3 c = mix(vec3(.045,.041,.072),vec3(.49,.53,.70),smoothstep(-.18,.70,dir.y));
  float upper = smoothstep(.66,.74,dir.y+.27*dir.x);
  float strip = 1.-smoothstep(.025,.082,abs(dir.x+.34*dir.y+.61));
  float edge = smoothstep(.69,.76,dir.x-.26*dir.y);
  return c + upper*vec3(1.42,1.39,1.38) + strip*vec3(2.4) + edge*vec3(1.0,.85,.80);
}
`;
