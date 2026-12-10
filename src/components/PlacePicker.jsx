import { useEffect, useId, useMemo, useState } from "react";
import { useLang } from "@/lib/i18n.js";
import { loadPlaces, placeLabel, searchPlaces } from "@/lib/places.js";

/** Type-ahead birthplace box. value is the chosen place or null. */
export default function PlacePicker({ value, onChange, invalid }) {
  const { t, lang } = useLang();
  const id = useId();
  const [text, setText] = useState(value ? placeLabel(value, lang) : "");
  const [places, setPlaces] = useState(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  // Fetch the list when someone starts typing.
  const wanted = open && text.trim().length >= 2;
  useEffect(() => {
    if (!wanted || places) return undefined;
    let live = true;
    loadPlaces().then((list) => live && setPlaces(list), () => live && setPlaces([]));
    return () => { live = false; };
  }, [wanted, places]);

  const matches = useMemo(() => (places && !value ? searchPlaces(places, text) : []), [places, text, value]);
  const showList = wanted && !value && matches.length > 0;

  function choose(place) {
    onChange(place);
    setText(placeLabel(place, lang));
    setOpen(false);
  }

  function onKeyDown(event) {
    if (!showList) return;
    if (event.key === "ArrowDown") setActive((i) => (i + 1) % matches.length);
    else if (event.key === "ArrowUp") setActive((i) => (i - 1 + matches.length) % matches.length);
    else if (event.key === "Enter") choose(matches[active]);
    else if (event.key === "Escape") setOpen(false);
    else return;
    event.preventDefault();
  }

  return (
    <div className="relative min-w-0" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <label htmlFor={id} className="label">{t("form.place")}</label>
      <input
        id={id} value={text} placeholder={t("form.placeHint")} autoComplete="off" spellCheck="false" maxLength={80}
        role="combobox" aria-expanded={showList} aria-controls={`${id}-list`} aria-autocomplete="list" aria-invalid={invalid}
        aria-activedescendant={showList ? `${id}-${active}` : undefined}
        onChange={(e) => { setText(e.target.value); setActive(0); setOpen(true); if (value) onChange(null); }}
        onFocus={() => setOpen(true)} onKeyDown={onKeyDown} className="field"
      />
      {showList && (
        <ul id={`${id}-list`} role="listbox" aria-label={t("form.place")} className="absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-xl border border-border bg-card py-1 shadow-2xl shadow-black/60">
          {matches.map((place, i) => (
            <li
              key={`${place.name}${place.lat}${place.lon}`} id={`${id}-${i}`} role="option" aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()} onClick={() => choose(place)} onMouseEnter={() => setActive(i)}
              className={`cursor-pointer px-4 py-3 leading-snug ${i === active ? "bg-primary/15" : ""}`}
            >
              {placeLabel(place, lang)}
            </li>
          ))}
        </ul>
      )}
      {wanted && !value && places && !matches.length && <p role="status" className="mt-2 text-sm text-muted-foreground">{t("form.placeNone")}</p>}
    </div>
  );
}
