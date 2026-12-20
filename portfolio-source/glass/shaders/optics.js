export const optics = /* glsl */ `
vec2 fresnelAmplitude(float nFrom, float nTo, float cosFrom, float cosTo) {
  float a = nFrom * cosFrom, b = nTo * cosTo;
  float c = nTo * cosFrom, d = nFrom * cosTo;
  return vec2((a - b) / (a + b), (c - d) / (c + d));
}

vec3 airyReflectance(float first, float second, vec3 phaseCosine) {
  float product = first * second;
  vec3 interference = (2.0 * product) * phaseCosine;
  return (first * first + second * second + interference) /
         (1.0 + product * product + interference);
}

float filmThickness(vec3 p) {
  float fold = 3.8 * p.x + 2.4 * p.y + 2.8 * p.z;
  float ripple = sin(3.4 * p.y - 1.7 * p.z + 0.55 * uTime);
  return 230.0 + 96.0 * sin(fold + 1.5 * ripple - 0.90 * uTime) +
                 52.0 * sin(1.6 * fold - 1.1 * ripple + 0.40 * uTime);
}

vec3 surfaceReflectance(float cosine, float nFrom, float nTo, vec3 filmPoint, float coating) {
  float cosFrom = clamp(cosine, 0.0, 1.0);
  float tangentialIndexSq = nFrom * nFrom * (1.0 - cosFrom * cosFrom);
  float sin2To = tangentialIndexSq / (nTo * nTo);
  if (sin2To >= 1.0) return vec3(1.0);
  float cosTo = sqrt(1.0 - sin2To);
  vec2 bare = fresnelAmplitude(nFrom, nTo, cosFrom, cosTo);
  float uncoated = 0.5 * dot(bare, bare);
  if (coating == 0.0) return vec3(uncoated);

  const float filmIndex = 2.10;
  // Every transmitted ray has an air endpoint, so it also propagates in the film.
  float cosFilm = sqrt(1.0 - tangentialIndexSq / (filmIndex * filmIndex));
  vec2 first = fresnelAmplitude(nFrom, filmIndex, cosFrom, cosFilm);
  vec2 second = fresnelAmplitude(filmIndex, nTo, cosFilm, cosTo);
  // shortcut: One wavelength per RGB channel. Use spectral integration for color matching.
  const vec3 wavelengthNm = vec3(650.0, 550.0, 450.0);
  vec3 phaseCosine = cos((12.5663706 * filmIndex * filmThickness(filmPoint) * cosFilm) / wavelengthNm);
  vec3 s = airyReflectance(first.x, second.x, phaseCosine);
  vec3 p = airyReflectance(first.y, second.y, phaseCosine);
  return mix(vec3(uncoated), clamp(0.5 * (s + p), 0.0, 1.0), coating);
}
`;
