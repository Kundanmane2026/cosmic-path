const MASTER = new Set([11, 22, 33]);

export function reduceNumber(value) {
  let n = Math.abs(Math.trunc(value));
  while (n > 9 && !MASTER.has(n)) n = [...String(n)].reduce((sum, digit) => sum + Number(digit), 0);
  return n;
}

const digitSum = (text) => [...String(text)].reduce((sum, digit) => sum + Number(digit), 0);

/** Every digit of the birth date added together, then reduced. */
export const lifePath = ({ year, month, day }) => reduceNumber(digitSum(year) + digitSum(month) + digitSum(day));

/** Pythagorean letter values (a=1 … i=9, j=1 …). Accents are dropped first; null when there are no Latin letters. */
export function expression(name) {
  const letters = (name || "").normalize("NFD").toLowerCase().replace(/[^a-z]/g, "");
  if (!letters) return null;
  return reduceNumber([...letters].reduce((sum, ch) => sum + ((ch.charCodeAt(0) - 97) % 9) + 1, 0));
}

export const personalYear = ({ month, day }, year) => reduceNumber(reduceNumber(month) + reduceNumber(day) + reduceNumber(year));
