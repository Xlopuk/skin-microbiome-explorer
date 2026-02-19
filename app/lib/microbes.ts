export type MicrobeType = "bacteria" | "fungi";

export type MicrobeRole = "beneficial" | "neutral" | "pathogenic";

export interface Microbe {
  id: string;
  name: string;
  type: MicrobeType;
  abundance: number;
  role: MicrobeRole;
}

export const MICROBES: Microbe[] = [
  {
    id: "cutibacterium-acnes",
    name: "Cutibacterium acnes",
    type: "bacteria",
    abundance: 32,
    role: "beneficial",
  },
  {
    id: "staphylococcus-epidermidis",
    name: "Staphylococcus epidermidis",
    type: "bacteria",
    abundance: 24,
    role: "beneficial",
  },
  {
    id: "malassezia-globosa",
    name: "Malassezia globosa",
    type: "fungi",
    abundance: 18,
    role: "neutral",
  },
  {
    id: "candida-albicans",
    name: "Candida albicans",
    type: "fungi",
    abundance: 6,
    role: "pathogenic",
  },
  {
    id: "corynebacterium-kroppenstedtii",
    name: "Corynebacterium kroppenstedtii",
    type: "bacteria",
    abundance: 8,
    role: "neutral",
  },
  {
    id: "malassezia-restricta",
    name: "Malassezia restricta",
    type: "fungi",
    abundance: 12,
    role: "beneficial",
  },
];

