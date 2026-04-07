/**
 * GeoJSON validation for uploads ships in Phase 2.
 * Phase 1 keeps the module so imports and folder structure stay stable.
 */
export function validateGeoJSONForUpload(
  raw: string,
): { ok: true } | { ok: false; error: string } {
  void raw;
  return { ok: false, error: "GeoJSON upload is not enabled in Phase 1" };
}
