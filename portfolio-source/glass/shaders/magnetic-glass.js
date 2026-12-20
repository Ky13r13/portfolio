// Thin glass relief sampled through the flux surfaces of a point magnetic dipole.
export const magneticGlass = /* glsl */ `
float magneticHeight(vec2 p, vec2 wake, vec3 moment) {
  float radius2 = dot(p, p);
  // Outer folds lag behind the core during a sweep of the pointer.
  p += wake * (1.0 - exp(-1.4 * radius2));
  p.x += 0.12 * sin(1.7 * p.y + 0.48 * uTime);
  vec3 r = vec3(p, 0.66);
  float invRadius = inversesqrt(dot(r, r));
  float cosine = dot(moment, r) * invRadius;
  float flux = (1.0 - cosine * cosine) * invRadius;
  float phase = 12.0 * flux + 0.55 * sin(0.62 * uTime + 3.0 * flux);
  float ribbon = 0.5 + 0.5 * cos(phase);
  return exp(-0.33 * radius2) * (0.13 + 0.36 * ribbon * ribbon);
}

vec3 magneticReflectance(float cosine, vec3 filmPoint, vec3 indices) {
  if (uIridescence == 0.0 || uDispersion == 0.0) {
    return surfaceReflectance(cosine, 1.0, indices.g, filmPoint, uIridescence);
  }
  // Blend from Flux's shared bare reflectance so small coating changes stay continuous.
  vec3 bare = surfaceReflectance(cosine, 1.0, indices.g, filmPoint, 0.0);
  vec3 coated = vec3(surfaceReflectance(cosine, 1.0, indices.r, filmPoint, 1.0).r,
                     surfaceReflectance(cosine, 1.0, indices.g, filmPoint, 1.0).g,
                     surfaceReflectance(cosine, 1.0, indices.b, filmPoint, 1.0).b);
  return mix(bare, coated, uIridescence);
}

vec3 magneticFilm(vec2 uv, vec2 xy) {
  if (uPull == 0.0) return backplate(uv);
  vec2 extent = framing() * vec2(uSize.x / uSize.y, 1.0);
  vec2 p = xy - uMagnet.xy * extent;
  vec2 lag = (uMagnet.xy - uMagnet.zw) * extent;
  vec2 wake = lag / (1.0 + length(lag));
  float angle = 0.65 + 0.20 * sin(0.32 * uTime) + 0.8 * wake.y + uView.x;
  vec3 moment = normalize(vec3(cos(angle), sin(angle), 0.42 + 0.32 * uView.y));
  float h = magneticHeight(p, wake, moment) * uPull;
  const float stepSize = 0.003;
  vec2 slope = (vec2(magneticHeight(p + vec2(stepSize, 0), wake, moment),
                     magneticHeight(p + vec2(0, stepSize), wake, moment)) * uPull - h) / stepSize;
  vec3 n = normalize(vec3(-slope, 1.0));
  const vec3 ray = vec3(0, 0, -1);
  vec3 indices = uIor + 0.5 * uDispersion * vec3(-1.0, 0.0, 1.0);
  // Single refracting relief interface, with the backplate a finite distance below it.
  vec3 bent = refract(ray, n, 1.0 / indices.g);
  vec2 depth = (0.72 + h) / (2.0 * extent);
  vec2 travel = bent.xy / -bent.z * depth;
  vec3 transmitted = backplate(uv + travel);
  if (uDispersion > 0.0) {
    vec3 red = refract(ray, n, 1.0 / indices.r);
    vec3 blue = refract(ray, n, 1.0 / indices.b);
    transmitted.r = backplate(uv + red.xy / -red.z * depth).r;
    transmitted.b = backplate(uv + blue.xy / -blue.z * depth).b;
  }
  vec3 outgoing = reflect(ray, n);
  vec3 reflection = environment(vec3(xy, h), outgoing);
  float strip = abs(outgoing.x + 0.38*outgoing.y - 0.42);
  reflection += vec3(2.8, 2.9, 3.1) * (1.0 - smoothstep(0.018, 0.09, strip));
  float coverage = smoothstep(0.0, 0.024, h);
  vec3 filmPoint = vec3(p - 0.6 * wake, 2.5 * h);
  vec3 reflectance = magneticReflectance(n.z, filmPoint, indices);
  return mix(transmitted, reflection, coverage * reflectance);
}
`;
