// Stable string hashing for deriving avatar / poster hues.
// Ported from frontend/design-prototype/screens.jsx.

export function charSum(value: string): number {
  let sum = 0;
  for (let i = 0; i < value.length; i++) {
    sum += value.charCodeAt(i);
  }
  return sum;
}

// Poster hue: the prototype uses (charSum * 47) % 360.
export function posterHue(title: string): number {
  return (charSum(title) * 47) % 360;
}
