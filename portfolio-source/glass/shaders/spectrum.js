// Photoelastic film between linear polarizers, under a reflective diffraction grating.
export const spectrum = /* glsl */ `
float lobe(float x, float mu, float low, float high) {
  float t = (x - mu) / (x < mu ? low : high);
  return exp(-0.5 * t * t);
}
// Wyman, Sloan & Shirley's multi-lobe fit of the CIE 1931 observer, then XYZ to linear sRGB.
vec3 wavelengthRgb(float nm) {
  vec3 xyz = vec3(1.056*lobe(nm,599.8,37.9,31.0) + 0.362*lobe(nm,442.0,16.0,26.7) - 0.065*lobe(nm,501.1,20.4,26.2),
                  0.821*lobe(nm,568.8,46.9,40.5) + 0.286*lobe(nm,530.9,16.3,31.1),
                  1.217*lobe(nm,437.0,11.8,36.0) + 0.681*lobe(nm,459.0,26.0,13.8));
  return mat3(3.2406,-0.9689,0.0557, -1.5372,1.8758,-0.2040, -0.4986,0.0415,1.0570) * xyz;
}
// Deviatoric stress ((sxx-syy)/2, sxy), scaled so its length is half the retardance in nm.
vec2 stressAt(vec2 p, vec2 load, vec2 force, float strength) {
  vec2 ambient = 210.0 * vec2(sin(2.1*p.x + 1.3*p.y + 0.6*sin(1.7*p.y + 0.4*uTime) - 0.35*uTime),
                              cos(1.6*p.y - 1.1*p.x + 0.5*sin(1.3*p.x - 0.3*uTime) + 0.27*uTime));
  vec2 r = p - load;
  float r2 = dot(r, r) + 0.015;
  // Flamant point load: purely radial stress proportional to cos(phi)/r, mirrored across the load line.
  float radial = -380.0 * strength * abs(dot(r, force)) / r2;
  return ambient + 0.5 * radial * vec2(r.x*r.x - r.y*r.y, 2.0*r.x*r.y) / r2;
}
vec3 spectrumFilm(vec2 uv, vec2 xy) {
  vec2 extent = framing() * vec2(uSize.x / uSize.y, 1.0);
  vec2 lag = (uMagnet.xy - uMagnet.zw) * extent;
  // A moving pointer presses harder and leans the load into its wake.
  vec2 force = normalize(vec2(0.0, -1.0) - 2.0 * lag);
  vec2 stress = stressAt(xy, uMagnet.xy * extent, force, uPull * (1.0 + 2.0 * length(lag)));
  float retardance = 2.0 * length(stress);
  float axis = 0.5 * atan(stress.y, stress.x);
  float polarizer = uView.x, analyzer = uView.x + uAnalyzer;
  float parallel = cos(analyzer - polarizer); parallel *= parallel;
  float mixing = sin(2.0*(axis - polarizer)) * sin(2.0*(axis - analyzer));

  // Circular grooves centered on the trailing point. Wavevector is conserved along each groove.
  vec2 radius = xy - uMagnet.zw * extent;
  vec2 across = radius / max(length(radius), 1e-4);
  vec3 light = normalize(vec3(-1.1 + 0.35*sin(0.23*uTime), 1.2, 1.7) - vec3(xy, 0.0));
  vec2 shift = light.xy + normalize(vec3(0.0, uView.y, 1.0)).xy;
  float along = dot(shift, vec2(-across.y, across.x));
  float envelope = uGrating * exp(-9.0 * along * along);
  float pathNm = 1250.0 * dot(shift, across);  // groove spacing times the tangential shift

  const float slits = 5.0;
  vec3 white = vec3(0.0), passed = vec3(0.0), diffracted = vec3(0.0);
  for (int i = 0; i < 16; ++i) {
    float nm = 405.0 + 19.0 * float(i);
    vec3 rgb = wavelengthRgb(nm);
    float delay = sin(3.14159265 * retardance / nm);
    white += rgb;
    // Malus with a retarder: cos^2(b-a) - sin2(t-a) sin2(t-b) sin^2(pi*D/lambda).
    passed += rgb * (parallel - mixing * delay * delay);
    float x = pathNm / nm, denom = slits * sin(3.14159265 * x);
    float peak = abs(denom) < 1e-3 ? 1.0 : sin(slits * 3.14159265 * x) / denom;
    diffracted += rgb * peak * peak;
  }
  passed = max(passed / white, 0.0);
  diffracted = max(diffracted / white, 0.0);
  return backplate(uv + 0.00003 * stress) * passed * (1.0 - 0.2 * uGrating) + 1.5 * envelope * diffracted;
}
`;
