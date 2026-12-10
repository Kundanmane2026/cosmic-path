/** Random whole number from 0 to max-1 with no bias. */
function randomBelow(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  const box = new Uint32Array(1);
  do crypto.getRandomValues(box); while (box[0] >= limit);
  return box[0] % max;
}

export const DECK_SIZE = 78;

/** Three different cards, each as { index: 0-77, reversed }. 0-21 are the majors. */
export function drawThree() {
  const deck = Array.from({ length: DECK_SIZE }, (_, i) => i);
  return [0, 1, 2].map(() => ({ index: deck.splice(randomBelow(deck.length), 1)[0], reversed: randomBelow(10) < 3 }));
}

/** The words for a card, from the dictionary's "cards" group. */
export function cardText(index, cards) {
  if (index < 22) return { name: cards.majors[index][0], meaning: cards.majors[index][1], major: true };
  const suit = cards.suits[Math.floor((index - 22) / 14)];
  const rank = cards.ranks[(index - 22) % 14];
  return { name: cards.of.replace("{rank}", rank[0]).replace("{suit}", suit[0]), meaning: `${suit[1]}: ${rank[1]}.`, major: false };
}
