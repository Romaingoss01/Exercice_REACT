import React, { useState } from "react"

export default function BarreFiltre({ categories, selected, onSelect }) {
  return (
    <div className="filters">
        {categories.map(cat => (
            <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={selected === cat ? "active" : ""}
            >
                {cat}
            </button>
        ))}
    </div>
  );
}


