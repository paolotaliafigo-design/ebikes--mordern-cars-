/**
 * PLACEHOLDER CONTENT: replace the brand, models, specs and prices below with the real ones.
 * Everything on the site, including the prices used by checkout, is read from this file.
 * Photos live in public/images/<id>.jpg.
 */
export const shop = {
  name: "Coldwatt",
  currency: "USD",
  locale: "en-US",
};

export type Range = "snow" | "ebike" | "car";

export type Product = {
  id: string;
  range: Range;
  name: string;
  kind: string;
  price: number;
  line: string;
  description: string;
  sizes: string[];
  /** Most units one order can hold. Cars are one-offs. */
  max: number;
  specs: [label: string, value: string][];
  alt: string;
};

export const ranges: Record<Range, { title: string; intro: string }> = {
  snow: {
    title: "Snow bikes",
    intro: "A track, a set of studs or a pair of skis. Three ways to keep riding after the road closes.",
  },
  ebike: {
    title: "E-bikes",
    intro: "For the commute, the school run, the long way home and the trail behind it.",
  },
  car: {
    title: "The cars",
    intro: "Three older cars that share the garage with the bikes. There is one of each.",
  },
};

export const products: Product[] = [
  {
    id: "ridge-t1", range: "snow", name: "Ridge T1", kind: "Electric tracked snow bike", price: 14480,
    line: "One ski, one track, no engine noise.",
    description: "A motocross-style chassis with a steering ski up front and a driven rubber track behind. You stand on it like a dirt bike and lean it through deep snow. The battery lifts out, so it can charge indoors overnight.",
    sizes: [], max: 2,
    specs: [["Drive", "Electric, rear track"], ["Peak power", "38 kW"], ["Battery", "6.2 kWh, removable"], ["Track", "307 cm, 57 mm lugs"], ["Weight", "118 kg"]],
    alt: "Dark green electric snow bike with a front ski and rear track, standing in deep snow",
  },
  {
    id: "drift-48", range: "snow", name: "Drift 48", kind: "Fat-tyre electric bike", price: 4290,
    line: "Studded 4.8-inch tyres for packed trails.",
    description: "Wide, low-pressure tyres float over packed snow, and the studs hold on when it turns to ice. Swap to a summer set and it works just as well on sand.",
    sizes: ["S", "M", "L"], max: 5,
    specs: [["Motor", "Mid-drive, 85 Nm"], ["Battery", "720 Wh, in frame"], ["Tyres", "26 × 4.8 in, studded"], ["Fork", "100 mm"], ["Weight", "27.4 kg"]],
    alt: "Pale grey fat-tyre electric bike on a packed snow trail",
  },
  {
    id: "kick-ski", range: "snow", name: "Kick", kind: "Ski bike, unpowered", price: 1165,
    line: "Gravity does the work.",
    description: "A full-suspension frame on two short skis. Sit down, point it downhill and steer with the bars. Check that your resort allows ski bikes on its lifts before you travel.",
    sizes: ["One size"], max: 5,
    specs: [["Drive", "None"], ["Suspension", "140 mm front, 120 mm rear"], ["Skis", "99 cm front and rear"], ["Rider height", "155 to 195 cm"], ["Weight", "13.6 kg"]],
    alt: "Yellow ski bike with two short skis on a groomed slope",
  },
  {
    id: "scree-160", range: "ebike", name: "Scree 160", kind: "Full-suspension e-MTB", price: 6350,
    line: "160 mm of travel for rough climbs and rougher descents.",
    description: "Built for steep, loose trails. The motor sits low in the frame to keep the bike planted, and the long-travel suspension takes the edge off everything you failed to avoid.",
    sizes: ["S", "M", "L", "XL"], max: 5,
    specs: [["Motor", "Mid-drive, 90 Nm"], ["Battery", "750 Wh"], ["Travel", "160 mm front and rear"], ["Wheels", "29 in"], ["Weight", "23.8 kg"]],
    alt: "Yellow full-suspension electric mountain bike on a rocky trail",
  },
  {
    id: "ferry-7", range: "ebike", name: "Ferry 7", kind: "City e-bike", price: 2940,
    line: "Mudguards, lights and a rack, already fitted.",
    description: "An everyday bike that is ready for rain when you collect it. The frame has a low top tube for easy mounting, and the lights run from the main battery.",
    sizes: ["S", "M", "L"], max: 5,
    specs: [["Motor", "Mid-drive, 60 Nm"], ["Battery", "500 Wh"], ["Gears", "9-speed"], ["Rack", "Up to 25 kg"], ["Weight", "22.1 kg"]],
    alt: "Dark green city e-bike with rack and mudguards beside a harbour wall",
  },
  {
    id: "mule-long", range: "ebike", name: "Mule Long", kind: "Longtail cargo e-bike", price: 4780,
    line: "Two kids or a week of groceries.",
    description: "The extended rear deck carries passengers or panniers, and the double kickstand holds it steady while you load. Small wheels keep the weight low.",
    sizes: ["One size"], max: 5,
    specs: [["Motor", "Mid-drive, 85 Nm"], ["Battery", "725 Wh"], ["Deck load", "Up to 80 kg"], ["Rider height", "158 to 192 cm"], ["Weight", "33.5 kg"]],
    alt: "Grey longtail cargo e-bike with wooden deck and black pannier",
  },
  {
    id: "causeway-r", range: "ebike", name: "Causeway R", kind: "Gravel e-bike", price: 3870,
    line: "Drop bars and a quiet push on the hills.",
    description: "The lightest bike in the range. It rides like an ordinary gravel bike on the flat, and the motor helps when the road tilts up or the wind turns.",
    sizes: ["S", "M", "L", "XL"], max: 5,
    specs: [["Motor", "Mid-drive, 50 Nm"], ["Battery", "400 Wh, in frame"], ["Tyres", "700 × 42 mm"], ["Gears", "12-speed"], ["Weight", "15.9 kg"]],
    alt: "Bone-white gravel e-bike with drop handlebars on a lakeside road",
  },
  {
    id: "rally-coupe", range: "car", name: "Rally coupe, 1974", kind: "Two-door coupe", price: 38600,
    line: "Four lamps, studded tyres and a matte black bonnet.",
    description: "The yellow car from the top of the page. Set up for winter rallies, with auxiliary lamps and a bonnet painted black to cut the glare. Come and see it before you commit.",
    sizes: [], max: 1,
    specs: [["Engine", "2.0 litre petrol"], ["Gearbox", "4-speed manual"], ["Drive", "Rear-wheel"], ["Odometer", "71,340 km"], ["Colour", "Sulfur yellow"]],
    alt: "Yellow 1970s rally coupe with four auxiliary lamps in a concrete garage",
  },
  {
    id: "box-4x4", range: "car", name: "Short 4x4, 1986", kind: "Off-road 4x4", price: 27450,
    line: "Gets the snow bikes to the trailhead.",
    description: "A square, short-wheelbase 4x4 on steel wheels with a full-length roof rack. It does the towing when the snow bikes go up the valley.",
    sizes: [], max: 1,
    specs: [["Engine", "3.0 litre diesel"], ["Gearbox", "5-speed manual"], ["Drive", "Selectable four-wheel"], ["Odometer", "184,900 km"], ["Colour", "Spruce green"]],
    alt: "Dark green boxy 1980s 4x4 with a roof rack in a concrete garage",
  },
  {
    id: "long-wagon", range: "car", name: "Long wagon, 1983", kind: "Estate", price: 19900,
    line: "Bikes on the roof, everything else in the back.",
    description: "A long estate with a flat load floor and roof bars for the bikes. The road bike in the photo is not included.",
    sizes: [], max: 1,
    specs: [["Engine", "2.3 litre petrol"], ["Gearbox", "4-speed manual"], ["Drive", "Rear-wheel"], ["Odometer", "142,610 km"], ["Colour", "Grey-blue"]],
    alt: "Grey-blue 1980s estate car carrying a bicycle on its roof",
  },
];

export const findProduct = (id: string) => products.find((p) => p.id === id);
export const inRange = (range: Range) => products.filter((p) => p.range === range);

const formatter = new Intl.NumberFormat(shop.locale, {
  style: "currency", currency: shop.currency, maximumFractionDigits: 0,
});
export const money = (amount: number) => formatter.format(amount);

export const photo = (id: string, width: number) =>
  `/.netlify/images?url=/images/${id}.jpg&w=${width}&q=78`;
