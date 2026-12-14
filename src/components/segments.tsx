import type { CSSProperties, ReactNode } from "react";

type Props = {
  label: string;
  items: {name: string; icon?: ReactNode}[];
  selected: number;
  onSelect: (index: number) => void;
};

export function Segments({label, items, selected, onSelect}: Props) {
  return (
    <div className="segments" role="group" aria-label={label}
      data-empty={selected < 0}
      style={{"--count": items.length, "--selected": Math.max(0, selected)} as CSSProperties}>
      {items.map(({name, icon}, i) => (
        <button key={name} type="button" aria-pressed={i === selected}
          aria-label={name} title={icon ? name : undefined} onClick={() => onSelect(i)}>
          {icon ?? name}
        </button>
      ))}
    </div>
  );
}
