// Synthetic two-band shading kernel. No production renderer claim.
export function shade({ flux, albedo, bounce }) {
  return albedo.map((x) => x * (flux + bounce));
}
