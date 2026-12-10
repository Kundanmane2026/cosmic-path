// Birthplace search over src/data/places.json (GeoNames, CC BY 4.0), downloaded only when it is needed.
let cache;

const fold = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
// Names people still type for places that have been renamed.
const ALIASES = {
  bombay: "mumbai", calcutta: "kolkata", madras: "chennai", bangalore: "bengaluru", banglore: "bengaluru", poona: "pune", baroda: "vadodara", mysore: "mysuru", mangalore: "mangaluru", banaras: "varanasi", benares: "varanasi", kashi: "varanasi",
  trivandrum: "thiruvananthapuram", cochin: "kochi", calicut: "kozhikode", pondicherry: "puducherry", simla: "shimla", gauhati: "guwahati", cawnpore: "kanpur", allahabad: "prayagraj", gurgaon: "gurugram", vizag: "visakhapatnam", trichy: "tiruchirappalli",
  dombivali: "dombivli", dombivili: "dombivli", ambarnath: "ambernath", "chhatrapati sambhajinagar": "aurangabad", sambhajinagar: "aurangabad", nasik: "nashik",
};

export function loadPlaces() {
  cache ??= import("../data/places.json").then(({ default: data }) =>
    data.places.map(([name, state, country, lat, lon, tz]) => ({ name, state: data.states[state], country, lat, lon, tz: data.tz[tz], key: fold(name) })),
  ).catch((error) => {
    cache = undefined;
    throw error;
  });
  return cache;
}

/** Best matches first: whole name, then start of name, then start of a later word. Indian places lead each group; the list is already by population. */
export function searchPlaces(places, query, limit = 8) {
  const q = fold(query.split(",")[0]);
  if (q.length < 2) return [];
  const terms = [q];
  for (const [old, now] of Object.entries(ALIASES)) if (q.length > 3 && old.startsWith(q)) terms.push(now);
  const groups = [[], [], [], [], [], []];
  for (const place of places) {
    let rank = -1;
    for (const term of terms) {
      const r = place.key === term ? 0 : place.key.startsWith(term) ? 1 : place.key.includes(" " + term) ? 2 : -1;
      if (r >= 0 && (rank < 0 || r < rank)) rank = r;
    }
    if (rank >= 0) groups[rank * 2 + (place.country === "IN" ? 0 : 1)].push(place);
  }
  return groups.flat().slice(0, limit);
}

export function placeLabel(place, locale = "en") {
  let country = place.country;
  try {
    country = new Intl.DisplayNames([locale], { type: "region" }).of(place.country) || country;
  } catch {
    /* keep the code */
  }
  return [place.name, place.state, country].filter(Boolean).join(", ");
}
