import type { Microbe } from "../lib/microbes";
import { MicrobeListItem } from "./MicrobeListItem";

interface MicrobeListProps {
  microbes: Microbe[];
}

export function MicrobeList({ microbes }: MicrobeListProps) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {microbes.map((microbe) => (
        <MicrobeListItem key={microbe.id} microbe={microbe} />
      ))}
    </ul>
  );
}

