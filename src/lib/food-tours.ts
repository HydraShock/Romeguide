export const foodTourCities = ["Rome", "Florence", "Venice"] as const;

type FoodTourCity = (typeof foodTourCities)[number];

type TourPhoto = {
  src: string;
  alt: string;
};

export type FoodTour = {
  slug: string;
  city: FoodTourCity;
  title: string;
  description: string;
  duration: string;
  schedule: string;
  guide?: string;
  sourcePath: string;
  hero: TourPhoto;
  detail: TourPhoto;
  highlights: { title: string; description: string }[];
  planningNote?: string;
};

export const FOOD_TOURS_PATH = "/food-tours";
export const FOOD_BOOKING_URL = "https://sweetandsaltytours.com/booking/";

function photo(file: string, alt: string): TourPhoto {
  return { src: `/images/food-tours/${file}.webp`, alt };
}

export const foodToursCover = photo("italy-aperitivo", "Italian aperitivo with wine, cured meats and bread");

// Photos and tour details come from the linked Sweet & Salty tour pages.
export const foodTours: FoodTour[] = [
  {
    slug: "rome-food-tour",
    city: "Rome",
    title: "Rome Food Tour",
    description: "Explore Rome’s historic center on a private food tour shaped around your group, from the market at Campo de’ Fiori to the lanes of Trastevere.",
    duration: "2.5–3.5 hours",
    schedule: "Morning or midday",
    sourcePath: "/rome-food-tour/",
    hero: photo("rome-pasta", "Plated Roman pasta tastings"),
    detail: photo("rome-market", "Produce stalls at a Rome market"),
    highlights: [
      { title: "From the market to the bakery", description: "See what’s in season at the market, then try Roman pizza and street food. The route can include a traditional bakery and a family-run butcher’s shop." },
      { title: "Roman pasta at a trattoria", description: "Learn what sets cacio e pepe, carbonara and amatriciana apart, and taste Roman cooking alongside Italian wine." },
      { title: "Artisan gelato", description: "Finish at a gelateria after the savory tastings." },
    ],
    planningNote: "Gluten-free and lactose-free options are listed for this tour. Mention any allergies or dietary needs when you send the request so the team can confirm what it can accommodate.",
  },
  {
    slug: "rome-dessert-tour",
    city: "Rome",
    title: "Rome Sweet Tour",
    description: "Discover Rome’s dessert traditions on a guided walk through the historic center, with stops at pastry shops, chocolate counters and gelaterias.",
    duration: "2 hours",
    schedule: "Morning or afternoon",
    sourcePath: "/sweet-tour/",
    hero: photo("rome-gelato", "Trays of gelato in a Rome gelateria"),
    detail: photo("rome-chocolate", "Assorted chocolates in a confectioner’s display"),
    highlights: [
      { title: "Handmade pastries and chocolate", description: "Sample small-batch sweets and learn how local shops turn simple ingredients into neighborhood favorites." },
      { title: "Tiramisù", description: "Taste the classic dessert and hear where sweets fit into everyday life in Rome." },
      { title: "Artisan gelato", description: "Compare flavors and learn how different ingredients and preparation methods change the texture of a scoop." },
    ],
  },
  {
    slug: "rome-wine-tasting-tour",
    city: "Rome",
    title: "Rome Wine Tour",
    description: "Explore Italian wines on a private afternoon tasting through Rome’s enoteche, with an aperitivo along the way.",
    duration: "About 2.5 hours",
    schedule: "Afternoon",
    guide: "Sommelier in English",
    sourcePath: "/wine-tour/",
    hero: photo("rome-wine-tasting", "Italian wine being tasted alongside food pairings"),
    detail: photo("rome-wine-bar", "A wine shop entrance lined with bottles"),
    highlights: [
      { title: "Wine bars with a sommelier", description: "Visit Roman enoteche and talk through the regions, producers and styles behind what you taste." },
      { title: "Three to seven wines by arrangement", description: "Build a tasting around styles you want to explore, from sparkling wine to reds and dessert wines. Ask in advance about specific regions or vintages." },
      { title: "Aperitivo pairings", description: "Taste how Italian wines go with cheeses, cured meats, bread and fruit, and take home ideas for your own aperitivo." },
    ],
    planningNote: "This experience is for guests aged 18 and over. For a group that includes children, consider the Rome Food Tour or Rome Sweet Tour.",
  },
  {
    slug: "florence-food-tour",
    city: "Florence",
    title: "Florence Food Tour",
    description: "Discover Florentine cooking on a private walk through medieval lanes and Renaissance squares, with a local guide who knows the city’s markets and cellars.",
    duration: "2.5–3.5 hours",
    schedule: "Morning or midday",
    sourcePath: "/florence-food-tour/",
    hero: photo("florence-tuscan-sandwich", "A filled Tuscan sandwich on the Florence food tour"),
    detail: photo("florence-tasting", "A Tuscan food tasting served in a terracotta bowl"),
    highlights: [
      { title: "A covered market in Florence", description: "Meet vendors and see the ingredients they use while your guide explains how the market fits into the city’s food culture." },
      { title: "Tuscan cheeses and cured meats", description: "Taste local cheeses, salami and dishes from the Florentine kitchen between stops in the center." },
      { title: "Wine in a historic cellar", description: "Taste Tuscan wine in a cellar setting and learn how local wine and food work together." },
    ],
  },
  {
    slug: "venice-bacaro-street-food-tour",
    city: "Venice",
    title: "Venice Bacarò Street Food Tour",
    description: "Explore San Polo and Dorsoduro on a private Venice street food tour built around bacari, the neighborhood bars where locals stop for small plates and a drink.",
    duration: "2.5–3.5 hours",
    schedule: "Morning or midday",
    sourcePath: "/venice-food-tour/",
    hero: photo("venice-cicchetti", "Venetian cicchetti on slices of bread"),
    detail: photo("venice-spritz", "Two glasses of spritz beside a canal in Venice"),
    highlights: [
      { title: "How to order at a bacarò", description: "Learn the rhythm of these neighborhood wine bars, from choosing small bites at the counter to ordering an ombra, a small glass of wine." },
      { title: "Venetian small plates", description: "Depending on the kitchen that day, tastings may include polenta with seafood, cuttlefish or preparations made with preserved cod." },
      { title: "Venetian aperitivo", description: "Try regional drinks such as wine, spritz or grappa as you move from one bar to the next." },
    ],
  },
  {
    slug: "venice-bacaro-market-food-tour",
    city: "Venice",
    title: "Venice Bacarò Market & Food Tour",
    description: "Start at the fresh market in central Venice on a private morning tour that pairs a market visit with cicchetti and drinks at traditional bacari.",
    duration: "3–3.5 hours",
    schedule: "10 am, Tuesday to Saturday",
    sourcePath: "/venice-food-tour/",
    hero: photo("venice-rialto", "Historic waterfront market buildings along a Venetian canal"),
    detail: photo("venice-bacaro", "Venetian cicchetti lined up at the counter"),
    highlights: [
      { title: "Seasonal ingredients at the market", description: "Look through stalls of fish, produce and meat with a guide who can explain how Venetians use what’s on display." },
      { title: "From the market to the tasting counter", description: "See those ingredients put to use in dishes such as soft polenta with marinated seafood, cuttlefish or stockfish, paired with regional wines." },
    ],
    planningNote: "Select the Bacarò Market & Street Food option on the booking form if you want the market visit included.",
  },
  {
    slug: "venice-dessert-tour",
    city: "Venice",
    title: "Venice Sweet Tour",
    description: "Spend a morning exploring Venetian bakeries and dessert shops with a local guide, from well-known pastry counters to places where residents shop.",
    duration: "2 hours",
    schedule: "10 am, daily",
    sourcePath: "/venice-sweet-tour/",
    hero: photo("venice-pastries", "Traditional pastries dusted with sugar in a Venetian shop"),
    detail: photo("venice-gelato", "Gelato on display in a Venice gelateria"),
    highlights: [
      { title: "Traditional cakes and cookies", description: "Find out which desserts are tied to Venice’s history, including a cake associated with the Doge." },
      { title: "Coffee or hot chocolate", description: "Pair Venetian cookies with an Italian coffee or a cup of hot chocolate along the route." },
      { title: "Homemade gelato", description: "Finish at a gelateria after a morning of sweet stops through the city." },
    ],
  },
];

export function foodTourPath(slug: string) {
  return `${FOOD_TOURS_PATH}/${slug}`;
}
