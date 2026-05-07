// Shared design tokens. Extracted from the magic-path monolith so module-scope
// primitives can read them without circular imports back into the monolith.
// Action 07 will replace the gradient + font literals with CSS-var-backed
// equivalents; until then, these mirror the strings the monolith uses.

export const goldGrad = 'linear-gradient(135deg, #B46428 0%, #D4842E 50%, #9A4E1A 100%)';
export const SERIF = "'Cinzel', 'Cormorant Garamond', Georgia, serif";
export const SANS = "'Josefin Sans', 'DM Sans', system-ui, sans-serif";
export const NUM = "'Josefin Sans', 'Jost', system-ui, sans-serif";
