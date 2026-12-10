export const MODULES = ["western", "vedic", "tarot", "numerology", "palmistry", "crystals", "vastu"];
export const LEVELS = [1, 2, 3, 4, 5];

// One file per lesson in src/data/lessons. Adding a file there adds the lesson.
const files = import.meta.glob("../data/lessons/*.json", { eager: true, import: "default" });

export const LESSONS = Object.values(files).sort(
  (a, b) => MODULES.indexOf(a.module) - MODULES.indexOf(b.module) || a.level - b.level || (a.order || 0) - (b.order || 0),
);

export const lessonsOf = (module) => LESSONS.filter((lesson) => lesson.module === module);
export const findLesson = (slug) => LESSONS.find((lesson) => lesson.slug === slug);
