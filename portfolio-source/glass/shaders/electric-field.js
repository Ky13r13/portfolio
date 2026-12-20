// Meridional slice through two equal, opposite point charges in a uniform medium.
export const electricField = /* glsl */ `
const float chargeOffset = 1.25;

vec3 drawCharge(vec3 base, vec2 offset, bool positive, float pixelSize) {
  float radius = 0.061;
  float disc = 1.0 - smoothstep(radius - pixelSize, radius + pixelSize, length(offset));
  vec3 ink = positive ? vec3(0.32, 0.095, 0.08) : vec3(0.075, 0.14, 0.31);
  vec2 bar = abs(offset) - vec2(0.031, 0.005);
  float symbol = max(bar.x, bar.y);
  if (positive) {
    vec2 upright = abs(offset) - vec2(0.005, 0.031);
    symbol = min(symbol, max(upright.x, upright.y));
  }
  float mark = 1.0 - smoothstep(-0.5 * pixelSize, 0.5 * pixelSize, symbol);
  return mix(base, mix(ink, vec3(1.0), mark), disc);
}

vec3 fieldDiagram(vec3 base, vec2 p, float pixelSize) {
  vec2 fromPlus = p + vec2(chargeOffset, 0.0);
  vec2 fromMinus = p - vec2(chargeOffset, 0.0);
  if (length(fromPlus) < 0.061 + pixelSize) return drawCharge(base, fromPlus, true, pixelSize);
  if (length(fromMinus) < 0.061 + pixelSize) return drawCharge(base, fromMinus, false, pixelSize);

  float invPlus = 1.0 / length(fromPlus);
  float invMinus = 1.0 / length(fromMinus);
  vec2 fieldVector = fromPlus * (invPlus * invPlus * invPlus)
                   - fromMinus * (invMinus * invMinus * invMinus);
  // F = cos(theta_plus) - cos(theta_minus). Its gradient is y*(Ey, -Ex),
  // so every constant-F curve runs tangent to the superposed Coulomb field.
  float flux = fromPlus.x * invPlus - fromMinus.x * invMinus;
  const float spacing = 0.20;
  float level = spacing * (clamp(floor(flux / spacing), 0.0, 9.0) + 0.5);
  float gradient = abs(p.y) * length(fieldVector);
  float lineDistance = abs(flux - level) / max(gradient, 1e-9);
  if (abs(p.x) < chargeOffset) lineDistance = min(lineDistance, abs(p.y));

  // The field points along +x on the perpendicular bisector. Put a chevron
  // at each exact crossing, including the axial line between the charges.
  if (abs(p.x) < 0.032) {
    float height = chargeOffset * sqrt(4.0 / (level * level) - 1.0);
    float dy = min(abs(abs(p.y) - height), abs(p.y));
    vec2 arm = vec2(-0.048, 0.027);
    vec2 offset = vec2(p.x - 0.024, dy);
    float t = clamp(dot(offset, arm) / dot(arm, arm), 0.0, 1.0);
    lineDistance = min(lineDistance, length(offset - t * arm));
  }
  float width = max(0.0032, 0.45 * pixelSize);
  float line = 1.0 - smoothstep(width - 0.45 * pixelSize, width + 0.55 * pixelSize, lineDistance);
  float brightness = dot(base, vec3(0.2126, 0.7152, 0.0722));
  vec3 ink = mix(vec3(0.85, 0.91, 1.0), vec3(0.047, 0.051, 0.12), smoothstep(0.08, 0.24, brightness));
  return mix(base, ink, 0.62 * line);
}
`;
