import { useMemo } from "react";
import en from "@/i18n/en.js";
import hi from "@/i18n/hi.js";
import mr from "@/i18n/mr.js";
import { actions, useStore } from "@/lib/store.js";

export const LANGUAGES = [
  { id: "en", label: "English", short: "EN" },
  { id: "hi", label: "हिंदी", short: "हि" },
  { id: "mr", label: "मराठी", short: "म" },
];

const DICT = { en, hi, mr };
const LOCALE = { en: "en-IN", hi: "hi-IN-u-nu-latn", mr: "mr-IN-u-nu-latn" };
const dig = (obj, path) => path.split(".").reduce((acc, key) => acc?.[key], obj);

function browserLang() {
  const first = (typeof navigator !== "undefined" && navigator.language ? navigator.language : "en").slice(0, 2);
  return DICT[first] ? first : "en";
}

export function useLang() {
  const { lang: saved } = useStore();
  const lang = DICT[saved] ? saved : browserLang();
  return useMemo(() => {
    /** t("a.b") returns text; t("a.b", { n: 3 }) fills {n}. Lists and groups come back as they are. */
    const t = (key, vars) => {
      const value = dig(DICT[lang], key) ?? dig(en, key) ?? key;
      return vars && typeof value === "string" ? value.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "") : value;
    };
    const formatDate = (date, options = { day: "numeric", month: "short", year: "numeric" }) => new Intl.DateTimeFormat(LOCALE[lang], options).format(date);
    return { lang, locale: LOCALE[lang], t, formatDate, setLang: actions.setLang };
  }, [lang]);
}

/** A lesson field in the chosen language, or English when there is no translation. */
export const localized = (record, field, lang) => record[`${field}_${lang}`] || record[`${field}_en`] || "";
