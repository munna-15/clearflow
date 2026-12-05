export type AreaZone = "Central" | "North" | "West" | "South";

export type ServiceAreaPoint = {
  id: string;
  name: string;
  zone: AreaZone;
  /** Position on the illustrative map, 0 to 100 (x from the left, y from the top). */
  x: number;
  y: number;
  /** Sample ZIP codes. When a ZIP is shared, the first area listed wins in the lookup. */
  zips: string[];
  note: string;
};

export const MAP_W = 400;
export const MAP_H = 500;

/**
 * Hand-drawn footprint of the sample service region, in the same 0 to 100
 * space as the area positions. Illustrative only: not to scale and not an
 * official boundary. Area names match `serviceAreas` in site.ts.
 */
export const metroOutline: [number, number][] = [
  [48, 0],
  [64, 0],
  [70, 8],
  [72, 18],
  [88, 22],
  [90, 32],
  [80, 38],
  [76, 50],
  [70, 60],
  [64, 70],
  [60, 78],
  [60, 92],
  [52, 98],
  [42, 96],
  [40, 86],
  [42, 74],
  [40, 66],
  [30, 66],
  [18, 62],
  [10, 54],
  [6, 46],
  [10, 36],
  [24, 30],
  [26, 18],
  [34, 12],
  [44, 8],
];

export const areas: ServiceAreaPoint[] = [
  {
    id: "georgetown",
    name: "Georgetown",
    zone: "North",
    x: 56,
    y: 6,
    zips: ["78626", "78628"],
    note: "A mix of historic homes near the square and newer neighborhoods.",
  },
  {
    id: "round-rock",
    name: "Round Rock",
    zone: "North",
    x: 62,
    y: 20,
    zips: ["78664", "78665", "78681"],
    note: "A large suburb north of Austin with many newer homes.",
  },
  {
    id: "cedar-park",
    name: "Cedar Park",
    zone: "North",
    x: 36,
    y: 22,
    zips: ["78613"],
    note: "Suburban neighborhoods northwest of Austin.",
  },
  {
    id: "pflugerville",
    name: "Pflugerville",
    zone: "North",
    x: 80,
    y: 27,
    zips: ["78660"],
    note: "Suburban neighborhoods northeast of Austin.",
  },
  {
    id: "hyde-park",
    name: "Hyde Park",
    zone: "Central",
    x: 57,
    y: 40,
    zips: ["78751"],
    note: "Historic bungalows, where older pipes and fixtures are common.",
  },
  {
    id: "mueller",
    name: "Mueller",
    zone: "Central",
    x: 67,
    y: 44,
    zips: ["78723"],
    note: "Newer homes and townhomes in a planned neighborhood.",
  },
  {
    id: "downtown-austin",
    name: "Downtown Austin",
    zone: "Central",
    x: 56,
    y: 52,
    zips: ["78701"],
    note: "Condos, older bungalows, and commercial spaces near the city core.",
  },
  {
    id: "zilker",
    name: "Zilker",
    zone: "Central",
    x: 43,
    y: 56,
    zips: ["78704"],
    note: "Mid-century homes and remodels close to the park and the river.",
  },
  {
    id: "south-congress",
    name: "South Congress",
    zone: "Central",
    x: 56,
    y: 64,
    zips: ["78704"],
    note: "Homes, shops, and restaurants along the South Congress corridor.",
  },
  {
    id: "lakeway",
    name: "Lakeway",
    zone: "West",
    x: 16,
    y: 44,
    zips: ["78734"],
    note: "Hill Country homes and lakeside properties.",
  },
  {
    id: "bee-cave",
    name: "Bee Cave",
    zone: "West",
    x: 27,
    y: 54,
    zips: ["78738"],
    note: "Hill Country homes and newer commercial space west of Austin.",
  },
  {
    id: "kyle",
    name: "Kyle",
    zone: "South",
    x: 50,
    y: 86,
    zips: ["78640"],
    note: "A fast-growing community south of Austin along the I-35 corridor.",
  },
];

/**
 * Matches a ZIP code, neighborhood, or city typed by the visitor.
 * A full address works too: a ZIP in it is tried first, then area names.
 */
export function findArea(query: string): ServiceAreaPoint | undefined {
  const q = query.trim().toLowerCase();
  if (!q) return undefined;

  const zip = q.match(/\b\d{5}\b/)?.[0];
  if (zip) return areas.find((a) => a.zips.includes(zip));

  if (q.length < 3) return undefined;
  return areas.find((a) => {
    const name = a.name.toLowerCase();
    return name.includes(q) || q.includes(name);
  });
}
