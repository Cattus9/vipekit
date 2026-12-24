"use client";

import { useState } from "react";
import { IconMorph } from "@/components/arc/icon-morph/icon-morph";
import { ExpandingArrowButton } from "@/components/motion/expanding-arrow-button";

const drinks = [
  ["Espresso", "$3"],
  ["Flat white", "$4"],
  ["Honey latte", "$5"],
  ["Cold brew", "$5"],
];

// Fictional café for the skill walkthrough. Photograph from Unsplash:
// https://unsplash.com/photos/barista-pouring-milk-into-coffee-cup-YplXDULeSFA
export function CafePreview() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((previous) => !previous);

  return (
    <div className="cafe" role="region" aria-label="Example café website"
      onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
      <div className="flex items-center justify-between">
        <span className="cafe-mark">
          <svg className="size-8" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M3 18a15 15 0 0 0 30 0H3ZM6 34h24" />
            {Array.from({ length: 11 }, (_, i) => <path key={i} d="M18 1v10" transform={`rotate(${(i-5)*16} 18 18)`} />)}
          </svg>
          Lento
        </span>
        <button type="button" aria-label="Coffee menu" aria-expanded={open}
          aria-controls="cafe-content" onClick={toggle} className="cafe-toggle">
          <IconMorph name="menu" state={open} size={24} />
        </button>
      </div>
      <div className="cafe-body">
        <div id="cafe-content" aria-live="polite">
          {open ? (
            <div className="cafe-menu">
              <h3>On the menu</h3>
              <dl>
                {drinks.map(([name, price]) => (
                  <div className="flex justify-between gap-4" key={name}><dt>{name}</dt><dd>{price}</dd></div>
                ))}
              </dl>
            </div>
          ) : (
            <h3>Slow mornings.<br /><em>Strong coffee.</em></h3>
          )}
        </div>
        <ExpandingArrowButton className="cafe-action" aria-expanded={open}
          aria-controls="cafe-content" onClick={toggle}>
          {open ? "Back to home" : "View menu"}
        </ExpandingArrowButton>
      </div>
      <p className="text-sm font-medium">Open daily &nbsp; 7 am – 5 pm</p>
    </div>
  );
}
