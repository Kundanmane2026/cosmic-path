const token = (name) => `hsl(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: token("background"), foreground: token("foreground"), card: token("card"), primary: token("primary"),
        "primary-foreground": token("primary-foreground"), secondary: token("secondary"), muted: token("muted"),
        "muted-foreground": token("muted-foreground"), accent: token("accent"), destructive: token("destructive"), border: token("border"),
      },
      fontFamily: { heading: ["var(--font-heading)"], body: ["var(--font-body)"], symbol: ["var(--font-symbol)"] },
    },
  },
};
