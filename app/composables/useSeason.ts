export type Season = "spring" | "summer" | "autumn" | "winter";

export const seasonLabel: Record<Season, string> = {
  spring: "Frühling",
  summer: "Sommer",
  autumn: "Herbst",
  winter: "Winter",
};

export const seasonIssue: Record<Season, string> = {
  spring: "01",
  summer: "02",
  autumn: "03",
  winter: "04",
};

export const seasonSwatch: Record<Season, string> = {
  spring: "#3F7430",
  summer: "#C99A2E",
  autumn: "#8B3A23",
  winter: "#3D5266",
};

export const seasonsOrdered: Season[] = ["spring", "summer", "autumn", "winter"];

export function useSeason() {
  return useState<Season>("wildgarten-season", () => "autumn");
}
