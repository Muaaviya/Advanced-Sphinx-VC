export type SeasonEntry = {
  id: string;
  date: string;
  title: string;
  detail: string;
  house: string;
  member: number;
  retail: number;
  note: string;
  code: string;
  featured?: boolean;
};

export const seasonEntries: SeasonEntry[] = [
  {
    id: "table-for-two",
    date: "07 Jun",
    title: "A table for two",
    detail: "Chef's counter · eight courses",
    house: "The Lantern House",
    member: 180,
    retail: 290,
    note: "Two seats · closes 28 May · no booking fees",
    code: "ADMIT · SPX 101.07",
  },
  {
    id: "cliffside-suite",
    date: "14 Jun",
    title: "Cliffside suite",
    detail: "One night · sea terrace",
    house: "Casa delle Onde",
    member: 420,
    retail: 610,
    note: "One night · closes 04 June · breakfast included",
    code: "ADMIT · SPX 114.06",
  },
  {
    id: "costa-aurelia",
    date: "21 Jun",
    title: "A week on the Costa Aurelia",
    detail: "Seven nights · private terrace · boat",
    house: "Casa Aurelia",
    member: 3900,
    retail: 6500,
    note: "Seven nights · closes 14 December · no booking fees",
    code: "ADMIT · SPX 204.14",
    featured: true,
  },
  {
    id: "after-hours",
    date: "02 Jul",
    title: "After-hours museum",
    detail: "Private hour · two guests",
    house: "The Winter Garden",
    member: 75,
    retail: 120,
    note: "Two guests · closes 22 June · one private hour",
    code: "ADMIT · SPX 202.07",
  },
  {
    id: "sunrise-passage",
    date: "19 Jul",
    title: "Sunrise passage",
    detail: "Private boat · no crew",
    house: "Salt & Cedar",
    member: 260,
    retail: 380,
    note: "Two guests · closes 09 July · weather permitting",
    code: "ADMIT · SPX 119.07",
  },
  {
    id: "orchard-supper",
    date: "03 Aug",
    title: "The orchard supper",
    detail: "Long table · twelve guests",
    house: "Villa Meridian",
    member: 140,
    retail: 210,
    note: "Two seats · closes 24 July · one long table",
    code: "ADMIT · SPX 103.08",
  },
  {
    id: "room-above-vines",
    date: "22 Sep",
    title: "A room above the vines",
    detail: "Two nights · harvest",
    house: "Palazzo Neri",
    member: 680,
    retail: 940,
    note: "Two nights · closes 12 September · harvest lunch",
    code: "ADMIT · SPX 222.09",
  },
  {
    id: "last-warm-swim",
    date: "12 Oct",
    title: "The last warm swim",
    detail: "Sea cabin · one night",
    house: "Casa delle Onde",
    member: 310,
    retail: 460,
    note: "One night · closes 02 October · sea cabin",
    code: "ADMIT · SPX 112.10",
  },
];

export const featuredEntry =
  seasonEntries.find((entry) => entry.featured) ?? seasonEntries[0];

export const formatFare = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
