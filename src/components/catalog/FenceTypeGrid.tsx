import Link from "next/link";
import type { CSSProperties } from "react";
import { fenceCatalog } from "@/lib/mock-data/catalog";

export function FenceTypeGrid() {
  return (
    <div className="fence-grid">
      {fenceCatalog.fenceTypes.map((type) => (
        <article className="fence-card" key={type.id} style={{ "--accent": type.accent } as CSSProperties}>
          <div className="fence-card__topline" />
          <h3>{type.name}</h3>
          <p>{type.description}</p>
          <div className="tag-list">
            {type.parameters.slice(0, 3).map((parameter) => (
              <span key={parameter}>{parameter}</span>
            ))}
          </div>
          <Link className="text-link" href={`/fence-selector?type=${type.id}`}>
            Рассчитать
          </Link>
        </article>
      ))}
    </div>
  );
}
