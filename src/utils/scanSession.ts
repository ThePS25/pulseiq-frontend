const initiatedScanKeys = new Set<string>();

export function markScanInitiated(scanKey: string): boolean {
  if (initiatedScanKeys.has(scanKey)) return false;
  initiatedScanKeys.add(scanKey);
  return true;
}

export function createScanKey(): string {
  return crypto.randomUUID();
}
