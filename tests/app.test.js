import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import en from "../src/i18n/en.js";
import hi from "../src/i18n/hi.js";
import mr from "../src/i18n/mr.js";
import { QUIZZES, passMark } from "../src/data/quizzes.js";
import { expression, lifePath, personalYear, reduceNumber } from "../src/lib/numerology.js";
import { loadPlaces, searchPlaces } from "../src/lib/places.js";
import { DECK_SIZE, cardText, drawThree } from "../src/lib/tarot.js";

const shape = (x, path = "") => (x && typeof x === "object" ? Object.entries(x).flatMap(([k, v]) => shape(v, `${path}.${k}`)) : [path]);

describe("translations", () => {
  it("Hindi and Marathi have exactly the same entries as English", () => {
    expect(shape(hi).sort()).toEqual(shape(en).sort());
    expect(shape(mr).sort()).toEqual(shape(en).sort());
  });
  it("keep every {placeholder}", () => {
    for (const d of [en, hi, mr]) {
      expect(d.quiz.intro).toContain("{n}");
      expect(d.quiz.unanswered).toContain("{n}");
    }
  });
  it("have 12 signs, 12 houses, 27 nakshatras, 22 majors, 14 ranks", () => {
    for (const d of [en, hi, mr]) expect([d.signs, d.signLines, d.houseMeanings, d.nakshatras, d.cards.majors, d.cards.ranks, d.cards.suits, d.months].map((x) => x.length)).toEqual([12, 12, 12, 27, 22, 14, 4, 12]);
  });
});

describe("lessons", () => {
  const dir = new URL("../src/data/lessons/", import.meta.url);
  const lessons = readdirSync(dir).map((f) => ({ f, ...JSON.parse(readFileSync(new URL(f, dir))) }));
  it("are all 56, complete, and named after their file", () => {
    expect(lessons).toHaveLength(56);
    for (const l of lessons) {
      expect(l.f).toBe(`${l.slug}.json`);
      expect(Object.keys(en.sciences)).toContain(l.module);
      expect([1, 2, 3, 4, 5]).toContain(l.level);
      for (const key of ["title_en", "title_hi", "title_mr", "summary_en", "summary_hi", "summary_mr", "content_en"]) expect(l[key]?.trim(), `${l.slug} ${key}`).toBeTruthy();
    }
  });
});

describe("quizzes", () => {
  it("each question has four different options and a valid answer", () => {
    expect(Object.keys(QUIZZES)).toHaveLength(12);
    for (const [id, q] of Object.entries(QUIZZES)) for (const [prompt, options, right, note] of q.questions) {
      expect(new Set(options).size, `${id}: ${prompt}`).toBe(4);
      expect(options[right], prompt).toBeTruthy();
      expect(note).toBeTruthy();
    }
  });
  it("pass marks are 4 of 6 and 4 of 5", () => {
    expect(passMark(QUIZZES.vedic)).toBe(4);
    expect(passMark(QUIZZES["level-1"])).toBe(4);
  });
});

describe("numerology", () => {
  it("reduces, but keeps master numbers", () => {
    expect([9, 10, 11, 22, 29, 33, 1990].map(reduceNumber)).toEqual([9, 1, 11, 22, 11, 33, 1]);
  });
  it("life path and personal year", () => {
    expect(lifePath({ year: 1990, month: 7, day: 15 })).toBe(5); // 1+9+9+0+7+1+5 = 32
    expect(personalYear({ month: 7, day: 15 }, 2026)).toBe(5); // 7 + 6 + 1 = 14
  });
  it("expression handles accents, and names with no English letters", () => {
    expect(expression("Abc")).toBe(6);
    expect(expression("Ábç")).toBe(6);
    expect(expression("कुंदन")).toBeNull();
    expect(expression("")).toBeNull();
  });
});

describe("tarot", () => {
  it("draws three different cards", () => {
    for (let i = 0; i < 300; i++) {
      const draw = drawThree();
      expect(new Set(draw.map((c) => c.index)).size).toBe(3);
      for (const c of draw) expect(c.index >= 0 && c.index < DECK_SIZE).toBe(true);
    }
  });
  it("names all 78 cards differently in each language", () => {
    for (const d of [en, hi, mr]) expect(new Set(Array.from({ length: DECK_SIZE }, (_, i) => cardText(i, d.cards).name)).size).toBe(78);
    expect(cardText(77, en.cards).name).toBe("King of Pentacles");
  });
});

describe("birthplaces", () => {
  const top = async (q) => searchPlaces(await loadPlaces(), q)[0];
  it.each([["dombivli", "Dombivli"], ["dombivali", "Dombivli"], ["bombay", "Mumbai"], ["thane", "Thane"], ["kalyan", "Kalyan"], ["ambarnath", "Ambernath"], ["kolhapur", "Kolhapur"], ["bangalore", "Bengaluru"], ["kochi", "Kochi"], ["zagreb", "Zagreb"], ["new york", "New York City"], ["Mumbai, Maharashtra", "Mumbai"]])("%s finds %s", async (query, name) => {
    expect((await top(query)).name).toBe(name);
  });
  it("every place has usable coordinates and a time zone", async () => {
    for (const p of await loadPlaces()) {
      expect(Math.abs(p.lat) <= 90 && Math.abs(p.lon) <= 180 && Boolean(p.tz), p.name).toBe(true);
    }
    const zones = new Set((await loadPlaces()).map((p) => p.tz));
    for (const tz of zones) expect(() => new Intl.DateTimeFormat("en", { timeZone: tz }), tz).not.toThrow();
  });
  it("returns nothing for nonsense or one letter", async () => {
    const list = await loadPlaces();
    expect(searchPlaces(list, "zzzqqq")).toEqual([]);
    expect(searchPlaces(list, "m")).toEqual([]);
  });
});
