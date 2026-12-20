// A smooth implicit sculpture. The time-dependent deformation is art-directed.
export const surface = /* glsl */ `
mat2 turn(float a) { return mat2(cos(a), sin(a), -sin(a), cos(a)); }
mat3 pose;
vec3 phase;
void prepareSurface() {
  float t = uTime * 0.45;
  phase = vec3(sin(t), cos(0.81*t), sin(0.73*t+0.6));
  mat2 roll = turn(-0.51 + 0.12*phase.x);
  mat2 tilt = turn(0.47 + uView.y + 0.12*phase.z);
  mat2 pan = turn(0.24 + uView.x + 0.19*phase.x);
  if (uForm == 2) {
    roll = turn(-0.06);
    tilt = turn(uView.y + 0.06*phase.z);
    pan = turn(uView.x + 0.08*phase.x);
  }
  // Transform ray samples into object space.
  pose = mat3(1.0);
  for (int i=0; i<3; ++i) {
    vec3 v = pose[i]; v.xz = pan*v.xz; v.yz = tilt*v.yz; v.xy = roll*v.xy; pose[i] = v;
  }
}
float field(vec3 p) {
  p = pose*p;
  if (uForm == 2) {
    // A thin rounded pane with gently convex, rippling faces.
    p.z -= 0.045*sin(2.8*p.x+phase.x)*cos(3.4*p.y+phase.z);
    vec3 q = abs(p)-vec3(0.99,0.51,0.018);
    return (length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0)-0.145)*0.80;
  }
  if (uForm == 1) {
    p.xy += vec2(0.17*sin(2.1*p.y + phase.x), 0.13*sin(2.3*p.z + phase.z));
    p.x += 0.18*p.y*p.y;
    return (length(p/vec3(0.98,0.76,0.67))-1.0)*0.50;
  }
  p.xy /= vec2(1.12, 0.89);
  float radius = length(p.xy);
  vec2 a = p.xy / max(0.001, radius);
  float wave = 2.0*a.x*a.y;
  float petal = a.x*(4.0*a.x*a.x-3.0);
  float spine = 0.73 + 0.075*petal + 0.040*phase.x*wave;
  float depth = 0.24*wave + 0.17*a.y + 0.08*phase.z*petal;
  float thickness = 0.305 + 0.11*a.x - 0.06*wave + 0.035*phase.y*a.y;
  return (length(vec2(radius-spine, (p.z-depth)*1.08))-thickness)*0.63;
}
vec3 normalAt(vec3 p) {
  const vec2 h = vec2(0.001, -0.001);
  return normalize(h.xyy*field(p+h.xyy)+h.yyx*field(p+h.yyx)+h.yxy*field(p+h.yxy)+h.xxx*field(p+h.xxx));
}
// Sign selects an outside or inside walk. Starting inside needs an inward offset.
bool boundary(vec3 start, vec3 dir, float side, float limit, out vec3 hit) {
  float t = 0.0;
  for (int i=0; i<84; ++i) {
    hit = start+t*dir;
    float stepSize = side*field(hit);
    if (stepSize < 0.00065) return true;
    t += stepSize;
    if (t > limit) break;
  }
  return false;
}
`;
