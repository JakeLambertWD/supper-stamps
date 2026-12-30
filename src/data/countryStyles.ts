export type CountryStyle = {
  /** Behind the name on the stamp, and the title on recipe pages. */
  labelColour: string;
  /** Text on labelColour. Needs at least 4.5:1 contrast with it. */
  textColour: string;
  /** Recipe page background and headings. Dark enough for white text. */
  pageColour: string;
  /** Behind a recipe's ingredients. Light enough for dark text. */
  panelColour: string;
  /** Behind the rest of a recipe. A pale tint. */
  paperColour: string;
};

/**
 * Colours that go with each country's artwork in `public/stamps/<country id>.svg`.
 * Recipe pages darken them for dark mode. A country that isn't listed gets a plain look.
 */
export const countryStyles: Record<string, CountryStyle> = {
  argentina: {
    labelColour: "#ffffff",
    textColour: "#1d4f7c",
    pageColour: "#2a6f9e",
    panelColour: "#f8c545",
    paperColour: "#eef7fd",
  },
  austria: {
    labelColour: "#b3202a",
    textColour: "#ffffff",
    pageColour: "#b3202a",
    panelColour: "#e9c46a",
    paperColour: "#fff6df",
  },
  china: {
    labelColour: "#f5c451",
    textColour: "#7d0f10",
    pageColour: "#b01a1a",
    panelColour: "#f5c451",
    paperColour: "#fff4e0",
  },
  egypt: {
    labelColour: "#17408b",
    textColour: "#ffd97a",
    pageColour: "#17408b",
    panelColour: "#8fd6cc",
    paperColour: "#fbf0d6",
  },
  greece: {
    labelColour: "#ffffff",
    textColour: "#1553a0",
    pageColour: "#1553a0",
    panelColour: "#b9d6f5",
    paperColour: "#f5faff",
  },
  hungary: {
    labelColour: "#7d1f35",
    textColour: "#ffffff",
    pageColour: "#7d1f35",
    panelColour: "#f3c65f",
    paperColour: "#fdf6ec",
  },
  india: {
    labelColour: "#0d6b50",
    textColour: "#ffffff",
    pageColour: "#a81556",
    panelColour: "#ffb14d",
    paperColour: "#fff3e3",
  },
  indonesia: {
    labelColour: "#f0d6a0",
    textColour: "#4e2510",
    pageColour: "#4e2510",
    panelColour: "#e3b878",
    paperColour: "#fbf1dc",
  },
  israel: {
    labelColour: "#1f5fbf",
    textColour: "#ffffff",
    pageColour: "#1f5fbf",
    panelColour: "#cfd8a3",
    paperColour: "#faf3e2",
  },
  italy: {
    labelColour: "#1b6b3c",
    textColour: "#ffffff",
    pageColour: "#1b6b3c",
    panelColour: "#f9d84a",
    paperColour: "#fffbe8",
  },
  jamaica: {
    labelColour: "#15151a",
    textColour: "#fccb1a",
    pageColour: "#0f6b33",
    panelColour: "#fccb1a",
    paperColour: "#f3faee",
  },
  japan: {
    labelColour: "#f6f3ea",
    textColour: "#b3141f",
    pageColour: "#23457c",
    panelColour: "#f2c3bf",
    paperColour: "#f8f5ec",
  },
  lebanon: {
    labelColour: "#c8202f",
    textColour: "#ffffff",
    pageColour: "#b51c2a",
    panelColour: "#b9dcbc",
    paperColour: "#fdf8ee",
  },
  mexico: {
    labelColour: "#ffc928",
    textColour: "#7a0f4b",
    pageColour: "#b81a62",
    panelColour: "#ffc928",
    paperColour: "#fff2f7",
  },
  morocco: {
    labelColour: "#0c5f56",
    textColour: "#ffffff",
    pageColour: "#0c5f56",
    panelColour: "#f0b08f",
    paperColour: "#fbf3e2",
  },
  portugal: {
    labelColour: "#f2c230",
    textColour: "#173f86",
    pageColour: "#1d4fa0",
    panelColour: "#f5cf55",
    paperColour: "#f4f8ff",
  },
  "south-korea": {
    labelColour: "#1f3f8f",
    textColour: "#ffffff",
    pageColour: "#1f3f8f",
    panelColour: "#f7b8cb",
    paperColour: "#fbfaf5",
  },
  spain: {
    labelColour: "#a81c22",
    textColour: "#ffe08a",
    pageColour: "#a81c22",
    panelColour: "#f9c440",
    paperColour: "#fff7e3",
  },
  thailand: {
    labelColour: "#efb737",
    textColour: "#3a1660",
    pageColour: "#4b2180",
    panelColour: "#f0c04e",
    paperColour: "#f9f3ff",
  },
  tunisia: {
    labelColour: "#1467b0",
    textColour: "#ffffff",
    pageColour: "#1467b0",
    panelColour: "#ead9ae",
    paperColour: "#fafaf6",
  },
  turkey: {
    labelColour: "#0b6b78",
    textColour: "#ffffff",
    pageColour: "#0b6b78",
    panelColour: "#f2b5a7",
    paperColour: "#f2fafa",
  },
  "united-states": {
    labelColour: "#24407f",
    textColour: "#ffffff",
    pageColour: "#24407f",
    panelColour: "#f4b6bb",
    paperColour: "#fafbff",
  },
};
