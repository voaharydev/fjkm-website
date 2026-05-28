const BRANCH_NAMES: Record<string, string> = {
  SSA: "Sampana Sekoly Alahady",
  SAFIF: "Sampana Fifohazana",
  SAF: "Sampana Fifohazana",
  DORKASY: "Sampana Dorkasy",
  DOR: "Sampana Dorkasy",
  AFF: "Sampan'asa AFF — Asa Fitoriana ny Filazantsara",
  HAZ: "Voamieran'ny Hazakazaka Masina",
  STK: "Sampana Tanora Kristiana",
  SLK: "Sampana Lehilahy Kristiana",
  SAMPATI: "Sampana Mpanazava sy Tily",
  SAM: "Sampana Mpanazava sy Tily",
};

export function formatBranchName(code: string | undefined): string | undefined {
  if (!code?.trim()) {
    return undefined;
  }

  const normalized = code.trim().toUpperCase();

  return BRANCH_NAMES[normalized] ?? code.trim();
}
