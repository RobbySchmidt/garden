export type ArtKategorie =
  | "Vogel"
  | "Säugetier"
  | "Wildbiene"
  | "Schmetterling"
  | "Amphibie";

export type Art = {
  slug: string;
  name: string;
  latein: string;
  kategorie: ArtKategorie;
  groesse: string;
  lebensraum: string;
  aktiv: string;
  image: { src: string; alt: string };
};
