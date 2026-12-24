import type { CSSProperties } from "react";

/** Stagger position for the .reveal, .reveal-image and .reveal-stamp entrance animations. */
export function rv(i: number): CSSProperties {
  return { "--i": i } as CSSProperties;
}
