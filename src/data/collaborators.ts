import alfagroup from "../assets/collaborators/alfagroup.svg";
import nordpack from "../assets/collaborators/nordpack.svg";
import bioline from "../assets/collaborators/bioline.svg";
import metex from "../assets/collaborators/metex.svg";
import granfood from "../assets/collaborators/granfood.svg";

export interface Collaborator {
  name: string;
  logo: string;
}

/** Placeholder partner logos — swap for real collaborator logos when available. */
export const collaborators: Collaborator[] = [
  { name: "Alfa Group", logo: alfagroup.src },
  { name: "NordPack", logo: nordpack.src },
  { name: "BioLine", logo: bioline.src },
  { name: "Metex", logo: metex.src },
  { name: "GranFood", logo: granfood.src },
];
