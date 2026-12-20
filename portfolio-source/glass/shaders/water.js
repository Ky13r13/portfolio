// Ray-traced pool: heightfield water, a floating glass orb, and floor caustics.
export const water = /* glsl */ `
const float poolDepth = 1.15, orbRadius = 0.42;
const vec3 sunDir = vec3(0.4511, 0.5514, 0.7017);
// Wavevector xy, amplitude z.
const vec3 swell[5] = vec3[5](vec3(2.6, 1.2, 0.045), vec3(-2.2, 3.7, 0.028), vec3(8.2, -4.7, 0.012),
                              vec3(3.1, 17.7, 0.005), vec3(-23.1, -17.6, 0.0022));
vec3 orbCenter, absorb, deepColor;
vec2 stirPoint;
float stirAmp;

// Outgoing ring wave with analytic gradient: returns (height, d/dx, d/dy).
vec3 ring(vec2 q, float r0, float amp, float k, float speed) {
  float r = sqrt(dot(q, q) + 1e-4), x = max(r - r0, 0.0);
  float ph = k * x - speed * uTime;
  float env = amp * exp(-1.8 * x) / (1.0 + 4.0 * x);
  float slope = r < r0 ? 0.0 : env * ((-1.8 - 4.0 / (1.0 + 4.0 * x)) * sin(ph) + k * cos(ph));
  return vec3(env * sin(ph), slope * q / r);
}
vec3 water(vec2 p) {
  vec3 w = vec3(0.0);
  for (int i = 0; i < 5; ++i) {
    vec2 k = swell[i].xy;
    // Deep-water dispersion, omega = sqrt(g|k|), slowed for the screen.
    float ph = dot(k, p) - 0.42 * sqrt(9.81 * length(k)) * uTime + 1.7 * float(i);
    w += swell[i].z * vec3(sin(ph), k * cos(ph));
  }
  w += ring(p - stirPoint, 0.0, stirAmp, 17.0, 7.0);
  w += ring(p - orbCenter.xy, 0.38, 0.008, 12.0, 4.5);
  return w * uPull;
}
float hitWater(vec3 o, vec3 d) {
  float slab = 0.17 * uPull + 0.01;  // bounds |height|
  if (abs(d.z) < 1e-5) return -1.0;
  float ta = (slab - o.z) / d.z, tb = (-slab - o.z) / d.z;
  float t = max(min(ta, tb), 1e-3), end = max(ta, tb);
  if (end < t) return -1.0;
  vec3 p = o + t * d;
  float side = p.z > water(p.xy).x ? 1.0 : -1.0, prev = t;
  float pace = 0.8 / (abs(d.z) + 0.6 * uPull * length(d.xy) + 1e-3);
  for (int i = 0; i < 64; ++i) {
    p = o + t * d;
    float gap = side * (p.z - water(p.xy).x);
    if (gap < 0.0) {
      for (int j = 0; j < 6; ++j) {
        float mid = 0.5 * (prev + t);
        vec3 q = o + mid * d;
        if (side * (q.z - water(q.xy).x) < 0.0) t = mid; else prev = mid;
      }
      return 0.5 * (prev + t);
    }
    if (t >= end) break;
    prev = t;
    t = min(t + max(gap * pace, 0.004), end);
  }
  return t;  // shortcut: out of steps at grazing angles, accept the last point; raise the cap if the horizon shimmers
}
float hitOrb(vec3 o, vec3 d, bool inside) {
  vec3 oc = o - orbCenter;
  float b = dot(oc, d), disc = b * b - dot(oc, oc) + orbRadius * orbRadius;
  if (disc < 0.0) return -1.0;
  float t = inside ? -b + sqrt(disc) : -b - sqrt(disc);
  return t > 1e-3 ? t : -1.0;
}
vec3 sky(vec3 d) {
  vec3 horizon = pow(uPalette[2], vec3(2.2)), zenith = 0.55 * pow(uPalette[1], vec3(2.2));
  vec3 c = d.z >= 0.0 ? mix(horizon, zenith, sqrt(d.z)) : mix(horizon, 0.3 * zenith, sqrt(min(-3.0 * d.z, 1.0)));
  float sunCos = max(dot(d, sunDir), 0.0);
  c += vec3(1.0, 0.93, 0.82) * (60.0 * pow(sunCos, 2000.0) + 0.4 * pow(sunCos, 16.0));
  // A long strip light stretches into streaks across the moving water.
  return c + 2.2 * (1.0 - smoothstep(0.015, 0.05, abs(d.x - 0.35 * d.y + 0.55))) * smoothstep(0.02, 0.25, d.z);
}
vec2 sunLanding(vec2 p, float nWater) {
  vec3 g = water(p);
  vec3 t = refract(-sunDir, normalize(vec3(-g.yz, 1.0)), 1.0 / nWater);
  return p + t.xy * (poolDepth + g.x) / -t.z;
}
// shortcut: evaluates the surface point that calm water would map to q; exact inversion needs a search.
float caustic(vec2 q, float nWater) {
  vec3 calm = refract(-sunDir, vec3(0.0, 0.0, 1.0), 1.0 / nWater);
  vec2 p = q + calm.xy * poolDepth / calm.z;
  const float e = 0.012;
  vec2 a = sunLanding(p, nWater);
  vec2 ax = (sunLanding(p + vec2(e, 0.0), nWater) - a) / e;
  vec2 ay = (sunLanding(p + vec2(0.0, e), nWater) - a) / e;
  // Energy conservation: sunlight from a patch lands spread over |det J| times the area.
  return min(1.0 / max(abs(ax.x * ay.y - ax.y * ay.x), 1e-3), 8.0);
}
vec3 poolFloor(vec2 q, float nWater) {
  vec3 base = backplate(0.5 + 0.2 * q);
  if (!uHasImage) {
    vec2 tile = abs(fract(q * 2.2) - 0.5);
    base *= 0.72 + 0.28 * (1.0 - smoothstep(0.44, 0.48, max(tile.x, tile.y)));
  }
  return base * (0.3 + 1.1 * caustic(q, nWater) * sunDir.z) * exp(-absorb * poolDepth / sunDir.z);
}
// One cheap lookup for the branch the tracer does not follow.
vec3 glance(vec3 p, vec3 d, int medium) {
  if (medium == 1) {
    if (d.z >= 0.0) return 0.6 * sky(d);
    float t = (-poolDepth - p.z) / d.z;
    return poolFloor(p.xy + t * d.xy, 1.333) * exp(-absorb * min(t, 8.0));
  }
  if (medium == 2) return 0.5 * sky(d);
  float t = hitOrb(p, d, false);
  if (t < 0.0) return sky(d);
  vec3 n = (p + t * d - orbCenter) / orbRadius;
  float edge = pow(1.0 + dot(d, n), 5.0);
  return mix(0.6 * deepColor + 0.25 * sky(refract(d, n, 0.67)), sky(reflect(d, n)), 0.06 + 0.94 * edge);
}
vec3 traceWater(vec3 o, vec3 d, float shift, float tFirst) {
  float nWater = 1.333 + 0.5 * shift, nGlass = uIor + shift;
  int medium = 0;  // 0 air, 1 water, 2 glass
  vec3 weight = vec3(1.0), color = vec3(0.0);
  for (int segment = 0; segment < 7; ++segment) {
    float tw = -1.0, tf = -1.0;
    if (medium == 0) tw = segment == 0 ? tFirst : hitWater(o, d);
    else if (medium == 1 && d.z > 0.0) tw = hitWater(o, d);
    if (medium == 1 && d.z < 0.0) tf = (-poolDepth - o.z) / d.z;
    float to = hitOrb(o, d, medium == 2);
    float t = 1e9; int kind = -1;
    if (tw > 0.0) { t = tw; kind = 0; }
    if (to > 0.0 && to < t) { t = to; kind = 1; }
    if (tf > 0.0 && tf < t) { t = tf; kind = 2; }
    if (medium == 1) weight *= exp(-absorb * min(t, 8.0));  // Beer-Lambert
    if (kind < 0) { color += weight * (medium == 1 ? deepColor : sky(d)); break; }
    vec3 p = o + t * d;
    if (kind == 2) { color += weight * poolFloor(p.xy, nWater); break; }
    vec3 n; float n1, n2, coat = 0.0; int next = 0;
    if (kind == 0) {
      vec3 g = water(p.xy);
      n = normalize(vec3(-g.yz, 1.0));
      n1 = medium == 0 ? 1.0 : nWater; n2 = medium == 0 ? nWater : 1.0;
      next = 1 - medium;
    } else {
      n = (p - orbCenter) / orbRadius;
      coat = uIridescence;
      if (medium == 2) { bool wet = p.z < water(p.xy).x; n1 = nGlass; n2 = wet ? nWater : 1.0; next = wet ? 1 : 0; }
      else { n1 = medium == 0 ? 1.0 : nWater; n2 = nGlass; next = 2; }
    }
    if (dot(n, d) > 0.0) n = -n;
    vec3 r = surfaceReflectance(-dot(n, d), n1, n2, p, coat);
    vec3 mirrored = reflect(d, n);
    if (all(greaterThanEqual(r, vec3(0.999)))) { o = p + 0.002 * n; d = mirrored; continue; }  // total internal reflection
    color += weight * r * glance(p + 0.002 * n, mirrored, medium);
    weight *= 1.0 - r;
    if (all(lessThan(weight, vec3(0.01)))) break;
    d = refract(d, n, n1 / n2);
    o = p - 0.002 * n;
    medium = next;
  }
  return color;
}
vec3 waterScene(vec2 uv) {
  float aspect = uSize.x / uSize.y;
  float yaw = uView.x + 0.06 * sin(0.11 * uTime), pitch = 0.62 + 0.3 * uView.y;
  const vec3 target = vec3(0.0, 0.3, -0.2);
  vec3 eye = target + 3.7 * vec3(sin(yaw) * cos(pitch), -cos(yaw) * cos(pitch), sin(pitch));
  vec3 forward = normalize(target - eye);
  vec3 right = normalize(cross(forward, vec3(0.0, 0.0, 1.0)));
  mat2x3 film = mat2x3(right, cross(right, forward));
  vec2 widen = vec2(aspect, 1.0) * max(1.0, 1.0 / aspect);
  vec3 d = normalize(1.9 * forward + film * ((2.0 * uv - 1.0) * widen));
  // Project the pointer's lead and trail onto the calm water plane.
  vec3 lead = normalize(1.9 * forward + film * (uMagnet.xy * widen));
  vec3 trail = normalize(1.9 * forward + film * (uMagnet.zw * widen));
  vec2 leadPoint = (eye + lead * (eye.z / max(-lead.z, 0.08))).xy;
  vec2 trailPoint = (eye + trail * (eye.z / max(-trail.z, 0.08))).xy;
  stirPoint = leadPoint;
  stirAmp = 0.003 + 0.05 * min(length(leadPoint - trailPoint), 1.0);
  orbCenter = vec3(clamp(trailPoint, vec2(-1.8), vec2(1.8)), 0.06 + 0.05 * sin(1.3 * uTime));
  vec3 cool = pow(uPalette[1], vec3(2.2));
  absorb = vec3(0.30, 0.09, 0.06) + 0.3 * (1.0 - cool);
  deepColor = 0.08 * cool;
  float tFirst = hitWater(eye, d);  // shared by all three channels
  vec3 c = traceWater(eye, d, 0.0, tFirst);
  if (uDispersion > 0.0) {
    c.r = traceWater(eye, d, -0.5 * uDispersion, tFirst).r;
    c.b = traceWater(eye, d, 0.5 * uDispersion, tFirst).b;
  }
  return 1.0 - exp(-1.25 * c);  // soft shoulder so sun glints don't clip hard
}
`;
