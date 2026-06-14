export interface FoodData {
  name: string;
  slug: string;
  scientificName: string;
  category: string;
  origin: string;
  description: string;
  image: string;
  growingConditions: {
    temperature: string;
    rainfall: string;
    soilType: string;
    sunlight: string;
  };
  seasonalInfo: {
    sowingSeason: string;
    harvestingSeason: string;
    climateType: string;
  };
  nutrition: {
    carbohydrates: number;
    protein: number;
    fat: number;
    fiber: number;
    calories: number;
    vitamins: string[];
    minerals: string[];
  };
  pestsAndDiseases: {
    name: string;
    symptoms: string;
    prevention: string;
  }[];
  funFacts: string[];
  farmToTable: string[];
  timeline?: {
    stage: string;
    title: string;
    description: string;
    duration: string;
    tips: string;
  }[];
}

export const rawFoods: FoodData[] = [
  {
    name: "Rice",
    slug: "rice",
    scientificName: "Oryza sativa",
    category: "Cereals & Grains",
    origin: "China / India",
    description: "Rice is the primary dietary staple for more than half of the world's population, particularly in Asia. It is semi-aquatic and typically grown in flooded paddies.",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=800",
    growingConditions: {
      temperature: "20C - 37C",
      rainfall: "100 - 150 cm (High water requirements)",
      soilType: "Clayey loam which retains water efficiently",
      sunlight: "Full sun, at least 6-8 hours daily"
    },
    seasonalInfo: {
      sowingSeason: "June - July (Kharif/Monsoon)",
      harvestingSeason: "November - December",
      climateType: "Hot and Humid Tropical"
    },
    nutrition: {
      carbohydrates: 28,
      protein: 2.7,
      fat: 0.3,
      fiber: 0.4,
      calories: 130,
      vitamins: ["Thiamin (B1)", "Niacin (B3)", "Vitamin B6"],
      minerals: ["Iron", "Manganese", "Phosphorus", "Selenium"]
    },
    pestsAndDiseases: [
      { name: "Stem Borer", symptoms: "Dead hearts in vegetative stage and whiteheads during flowering.", prevention: "Use resistant varieties, set up pheromone traps, and apply neem oil." },
      { name: "Rice Blast (Fungus)", symptoms: "Spindle-shaped lesions on leaves with grey centers and brown borders.", prevention: "Avoid excessive nitrogen fertilizers, spray pseudomonas fluorescens." }
    ],
    funFacts: [
      "There are more than 40,000 varieties of cultivated rice globally.",
      "Rice is thrown at newlyweds as a symbol of prosperity, fertility, and good fortune.",
      "To produce 1 kilogram of irrigated rice, farmers need about 2,500 liters of water."
    ],
    farmToTable: [
      "Ploughing and puddling the mud fields to retain water.",
      "Growing seedlings in nurseries and transplanting them into waterlogged paddies.",
      "Maintaining water levels and applying organic nutrients.",
      "Draining paddies 2 weeks before harvesting.",
      "Cutting the stalks, threshing to separate grain, and drying under the sun.",
      "Milling to remove hulls and polishing to get white rice."
    ]
  },
  {
    name: "Wheat",
    slug: "wheat",
    scientificName: "Triticum aestivum",
    category: "Cereals & Grains",
    origin: "Middle East (Levant)",
    description: "Wheat is a global staple grain used extensively for flour, bread, pasta, and baked goods, thriving in cooler seasonal climates.",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=800",
    growingConditions: {
      temperature: "10C - 24C",
      rainfall: "50 - 75 cm (Moderate)",
      soilType: "Well-drained clayey loam or silty loam",
      sunlight: "Bright sunny days, especially during grain filling"
    },
    seasonalInfo: {
      sowingSeason: "October - November (Rabi/Winter)",
      harvestingSeason: "March - April",
      climateType: "Temperate / Cool Dry Winter"
    },
    nutrition: {
      carbohydrates: 71,
      protein: 12.6,
      fat: 1.5,
      fiber: 12.2,
      calories: 327,
      vitamins: ["Thiamin (B1)", "Folate (B9)", "Vitamin E"],
      minerals: ["Zinc", "Magnesium", "Iron", "Copper", "Phosphorus"]
    },
    pestsAndDiseases: [
      { name: "Wheat Rust (Fungus)", symptoms: "Orange-brown powdery pustules on leaves and stems.", prevention: "Sow rust-resistant seeds early, apply fungicides if symptoms appear." },
      { name: "Aphids", symptoms: "Insects sucking sap from leaves, causing yellowing and sticky honeydew.", prevention: "Introduce natural predators like ladybugs, spray organic insecticidal soap." }
    ],
    funFacts: [
      "Wheat is grown on more land area than any other commercial crop on Earth.",
      "The wheat plant is a type of grass, and its grain is botanically a dry fruit called caryopsis.",
      "One bushel of wheat contains around 1 million individual kernels."
    ],
    farmToTable: [
      "Preparing dry, aerated soil beds by tilling.",
      "Sowing seeds using mechanical seed drills at a uniform depth.",
      "Providing light irrigation during tillering and flowering stages.",
      "Allowing grains to dry completely on the stalk in the hot spring sun.",
      "Combining harvester cuts, threshes, and cleans the wheat grains.",
      "Milling grains into flour or semolina at regional processing plants."
    ]
  },
  {
    name: "Maize",
    slug: "maize",
    scientificName: "Zea mays",
    category: "Cereals & Grains",
    origin: "Mexico",
    description: "Also known as Corn, Maize is a versatile cereal grain famous for its sweet kernels, bio-fuel uses, and starch processing.",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?q=80&w=800",
    growingConditions: {
      temperature: "18C - 27C",
      rainfall: "60 - 110 cm",
      soilType: "Deep, fertile loam rich in nitrogen and organic matter",
      sunlight: "Full sun, very sensitive to frost and shade"
    },
    seasonalInfo: {
      sowingSeason: "June - July (Rainfed) / Nov (Winter Maize)",
      harvestingSeason: "September - October / March - April",
      climateType: "Warm Tropical to Warm Temperate"
    },
    nutrition: {
      carbohydrates: 74,
      protein: 9.4,
      fat: 4.7,
      fiber: 7.3,
      calories: 365,
      vitamins: ["Vitamin A (Beta-carotene)", "Vitamin B6", "Folate"],
      minerals: ["Magnesium", "Potassium", "Phosphorus", "Iron"]
    },
    pestsAndDiseases: [
      { name: "Fall Armyworm", symptoms: "Large ragged holes in leaves, sawdust-like frass on whorls.", prevention: "Intercrop with field peas, hand-pick larvae, use bacillus thuringiensis." },
      { name: "Maize Smut (Fungus)", symptoms: "Galls forming on ears, tassels, and leaves, containing black spores.", prevention: "Crop rotation, clean tilling, removal of infected plants early." }
    ],
    funFacts: [
      "An average ear of corn has an even number of rows, usually 16 rows and 800 kernels.",
      "Corn is a major ingredient in many non-food items including fireworks, glue, and crayons.",
      "Every single strand of corn silk is attached to one individual kernel of corn."
    ],
    farmToTable: [
      "Deep tilling and preparing a well-fertilized bed.",
      "Sowing seeds in rows spaced about 75 cm apart.",
      "Weeding and applying nitrogen fertilizer during the knee-high stage.",
      "Pollination happens naturally via wind blowing pollen from tassels to silks.",
      "Harvesting when moisture content drops, either manually or via comb-picker.",
      "Shelling the cobs to release corn kernels for drying and animal feed or human consumption."
    ]
  },
  {
    name: "Mango",
    slug: "mango",
    scientificName: "Mangifera indica",
    category: "Fruits",
    origin: "India",
    description: "The King of Fruits, Mango is a succulent stone fruit beloved for its rich aromatic sweetness, vibrant golden flesh, and deep cultural heritage.",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=800",
    growingConditions: {
      temperature: "24C - 35C",
      rainfall: "75 - 250 cm",
      soilType: "Deep, well-drained alluvial or laterite soils",
      sunlight: "Abundant, direct sunlight for maximum flowering"
    },
    seasonalInfo: {
      sowingSeason: "July - August (Grafted sapling planting)",
      harvestingSeason: "April - July (Summer peak)",
      climateType: "Tropical/Subtropical Monsoonal"
    },
    nutrition: {
      carbohydrates: 15,
      protein: 0.8,
      fat: 0.3,
      fiber: 1.6,
      calories: 60,
      vitamins: ["Vitamin C", "Vitamin A", "Vitamin E", "Vitamin B6"],
      minerals: ["Potassium", "Copper", "Magnesium"]
    },
    pestsAndDiseases: [
      { name: "Mango Hopper", symptoms: "Insects suck sap from flowers, causing dry blossoms and soot mold.", prevention: "Prune trees to allow light, spray bio-pesticides during pre-flowering." },
      { name: "Powdery Mildew", symptoms: "White powdery growth on flowers and young fruit, causing them to drop.", prevention: "Apply sulfur dust or bio-fungicides when flower buds swell." }
    ],
    funFacts: [
      "Mango trees can grow up to 100 feet tall and can bear fruit for over 300 years.",
      "The mango is the national fruit of India, Pakistan, and the Philippines.",
      "Giving a basket of mangoes is considered a high gesture of friendship in India."
    ],
    farmToTable: [
      "Planting selected stone-grafted saplings in wide pits.",
      "Providing deep watering during formative years and restricting during winter to induce flowering.",
      "Blossoming of beautiful small pink-yellow flowers in late winter.",
      "Plucking fruits manually using a picker hook when they reach maturity.",
      "Washing latex off and sorting mangoes by size and ripeness.",
      "Ethylene gas exposure or straw-pack ripening before sending to markets."
    ]
  },
  {
    name: "Banana",
    slug: "banana",
    scientificName: "Musa acuminata",
    category: "Fruits",
    origin: "Southeast Asia / Papua New Guinea",
    description: "A fast-growing herbaceous plant that produces clusters of nutrient-rich yellow fruits, acting as an instant energy source globally.",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?q=80&w=800",
    growingConditions: {
      temperature: "20C - 35C",
      rainfall: "150 - 250 cm (Continuous moisture)",
      soilType: "Rich, deep, fertile well-drained loamy soil",
      sunlight: "Bright indirect or direct tropical sunlight"
    },
    seasonalInfo: {
      sowingSeason: "Year-round (preferably June-July or Oct-Nov)",
      harvestingSeason: "11-14 months after planting",
      climateType: "Wet Tropical / Equatorial"
    },
    nutrition: {
      carbohydrates: 22.8,
      protein: 1.1,
      fat: 0.3,
      fiber: 2.6,
      calories: 89,
      vitamins: ["Vitamin B6", "Vitamin C", "Riboflavin (B2)"],
      minerals: ["Potassium (high)", "Magnesium", "Manganese"]
    },
    pestsAndDiseases: [
      { name: "Panama Disease (Fusarium Wilt)", symptoms: "Leaves turn yellow from borders, wilt and hang like a skirt.", prevention: "Use tissue-cultured disease-free saplings, maintain proper drainage." },
      { name: "Banana Aphids", symptoms: "Curled leaves and stunted plant growth due to virus transmission.", prevention: "Remove infected mats, spray mineral oil." }
    ],
    funFacts: [
      "Botanically, bananas are classified as berries, and the plant itself is a giant herbaceous herb, not a tree.",
      "Bananas are naturally radioactive in trace amounts due to their high potassium-40 content.",
      "A bunch of bananas is called a hand, and individual bananas are called fingers."
    ],
    farmToTable: [
      "Selecting healthy suckers or tissue culture plants.",
      "Planting in highly organic manure pits with strict irrigation schedules.",
      "Supporting the heavy fruiting stem with bamboo props to prevent falling.",
      "Wrapping the fruit bunch in blue bags to protect from pests and sun damage.",
      "Cutting the entire mature green bunch while still firm.",
      "Washing in clean water and dividing into retail 'hands' for transport."
    ]
  },
  {
    name: "Apple",
    slug: "apple",
    scientificName: "Malus domestica",
    category: "Fruits",
    origin: "Central Asia (Kazakhstan)",
    description: "Apples are crisp, juicy pome fruits grown in temperate regions, famous for their red, green, and pink varieties.",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?q=80&w=800",
    growingConditions: {
      temperature: "15C - 24C (Requires 1000 chilling hours below 7C)",
      rainfall: "100 - 125 cm",
      soilType: "Deep, well-drained loamy soils with pH 6.0-6.8",
      sunlight: "Full sun, cool mountain slopes"
    },
    seasonalInfo: {
      sowingSeason: "January - February (Dormant sapling planting)",
      harvestingSeason: "August - October",
      climateType: "Cool Temperate / Montane"
    },
    nutrition: {
      carbohydrates: 13.8,
      protein: 0.3,
      fat: 0.2,
      fiber: 2.4,
      calories: 52,
      vitamins: ["Vitamin C", "Vitamin K", "Vitamin B6"],
      minerals: ["Potassium", "Manganese", "Copper"]
    },
    pestsAndDiseases: [
      { name: "Codling Moth", symptoms: "Wormholes in apple flesh filled with dark frass.", prevention: "Hang pheromone traps, wrap trunk with cardboard to catch larvae." },
      { name: "Apple Scab (Fungus)", symptoms: "Velvety brown spots on leaves and corky brown patches on apples.", prevention: "Prune trees to improve airflow, spray copper fungicides." }
    ],
    funFacts: [
      "It takes about 36 apples to make one gallon of apple cider.",
      "Apples float in water because 25% of their volume is actually air.",
      "The science of apple growing is called pomology."
    ],
    farmToTable: [
      "Planting grafted rootstock saplings in winter.",
      "Pruning trees during winter dormancy to establish structure.",
      "Bee hives placed in orchards to assist pollination in spring.",
      "Thinning excess small fruits to encourage remaining apples to grow larger.",
      "Plucking ripe apples by hand to avoid bruising.",
      "Cold storage preservation in carbon-controlled rooms for year-round supply."
    ]
  },
  {
    name: "Tomato",
    slug: "tomato",
    scientificName: "Solanum lycopersicum",
    category: "Vegetables",
    origin: "South America (Andes)",
    description: "Tomato is a juicy, red berry crop, botanically a fruit but culinarily treated as a versatile vegetable, core to global cuisines.",
    image: "https://images.unsplash.com/photo-1595855759920-86582396756a?q=80&w=800",
    growingConditions: {
      temperature: "18C - 28C",
      rainfall: "60 - 80 cm (Sensitive to waterlogging)",
      soilType: "Sandy loam or loamy soils rich in organic matter",
      sunlight: "6-8 hours of direct warm sunlight"
    },
    seasonalInfo: {
      sowingSeason: "June-July / Oct-Nov (Subtropics) / Jan-Feb",
      harvestingSeason: "3 months after transplanting",
      climateType: "Warm Temperate / Tropical Dry"
    },
    nutrition: {
      carbohydrates: 3.9,
      protein: 0.9,
      fat: 0.2,
      fiber: 1.2,
      calories: 18,
      vitamins: ["Vitamin C (High)", "Vitamin K", "Folate (B9)", "Vitamin A"],
      minerals: ["Potassium", "Manganese", "Copper"]
    },
    pestsAndDiseases: [
      { name: "Tomato Fruit Borer", symptoms: "Caterpillars bore holes in green tomatoes, causing rot.", prevention: "Intercrop with marigold, use neem extracts, manual collection." },
      { name: "Early Blight (Fungus)", symptoms: "Target-board circular dark spots on older leaves first.", prevention: "Keep foliage dry, prune lower leaves, apply copper fungicides." }
    ],
    funFacts: [
      "Tomato contains Lycopene, a powerful antioxidant that is healthier when tomatoes are cooked.",
      "La Tomatina is a famous festival in Spain where people throw tomatoes at each other.",
      "The first tomatoes imported to Europe were yellow and were called 'golden apples' in Italy."
    ],
    farmToTable: [
      "Sprouting seeds in plug trays in greenhouse nurseries.",
      "Transplanting seedlings into raised beds with staking support.",
      "Providing drip irrigation and calcium-rich fertilizers to prevent blossom end rot.",
      "Handpicking mature red or pink fruits to prolong shelf life.",
      "Washing, sorting by maturity, and packing in crates.",
      "Shipping in temperature-controlled trucks to local supermarkets."
    ]
  },
  {
    name: "Potato",
    slug: "potato",
    scientificName: "Solanum tuberosum",
    category: "Vegetables",
    origin: "Peru (Andean Highlands)",
    description: "Potato is an underground stem tuber that provides rich starch energy, representing one of the most widely cultivated root crops.",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=800",
    growingConditions: {
      temperature: "15C - 20C (Requires cool night temperatures)",
      rainfall: "50 - 85 cm",
      soilType: "Loose, well-aerated sandy loam with pH 5.2-6.0",
      sunlight: "Moderate sun, but tubers must remain dark underground"
    },
    seasonalInfo: {
      sowingSeason: "October - November (Planted as seed tubers)",
      harvestingSeason: "February - March",
      climateType: "Cool Winter / Highland subtropical"
    },
    nutrition: {
      carbohydrates: 17,
      protein: 2,
      fat: 0.1,
      fiber: 2.2,
      calories: 77,
      vitamins: ["Vitamin C", "Vitamin B6", "Niacin"],
      minerals: ["Potassium (Excellent)", "Iron", "Magnesium", "Phosphorus"]
    },
    pestsAndDiseases: [
      { name: "Late Blight (Oomycete)", symptoms: "Dark water-soaked lesions on leaves with white mold under humid conditions.", prevention: "Use certified disease-free seed potatoes, spray defensive fungicides." },
      { name: "Potato Tuber Moth", symptoms: "Larvae tunnel through leaves and drill holes in underground tubers.", prevention: "Keep tubers well covered with soil (earthing up), use pheromone traps." }
    ],
    funFacts: [
      "The potato was the first vegetable to be grown in outer space, aboard the Space Shuttle Columbia in 1995.",
      "Potato skins contain the majority of the fiber and a large portion of the vitamin C.",
      "There are over 4,000 native varieties of potatoes, mostly found in the Andes."
    ],
    farmToTable: [
      "Cutting seed potatoes with active 'eyes' and letting them cure.",
      "Tilling loose soil ridges and planting tubers 10 cm deep.",
      "Performing 'earthing up' by piling soil around the stems to prevent greening.",
      "Waiting for the above-ground vines to die down naturally.",
      "Digging up tubers carefully using tines or mechanical diggers.",
      "Curing potatoes in dark, ventilated warehouses to thicken the skin before sale."
    ]
  },
  {
    name: "Onion",
    slug: "onion",
    scientificName: "Allium cepa",
    category: "Vegetables",
    origin: "Central Asia",
    description: "Onions are pungent bulb vegetables that form the aromatic foundation of culinary dishes in almost every culture.",
    image: "https://images.unsplash.com/photo-1508747703725-719ae25d3d4b?q=80&w=800",
    growingConditions: {
      temperature: "15C - 25C",
      rainfall: "65 - 75 cm",
      soilType: "Fertile sandy loam or alluvial soil, free of rocks",
      sunlight: "Photoperiod sensitive; requires long sun hours to bulb"
    },
    seasonalInfo: {
      sowingSeason: "October - November (Rabi) / June (Kharif)",
      harvestingSeason: "March - May / Oct - Nov",
      climateType: "Mild Temperate / Dry Warm Summers"
    },
    nutrition: {
      carbohydrates: 9.3,
      protein: 1.1,
      fat: 0.1,
      fiber: 1.7,
      calories: 40,
      vitamins: ["Vitamin C", "Vitamin B6", "Folate"],
      minerals: ["Manganese", "Potassium", "Calcium"]
    },
    pestsAndDiseases: [
      { name: "Onion Thrips", symptoms: "Silver streaks on leaves, twisting, and premature drying.", prevention: "Use overhead sprinkler irrigation, spray neem formulation." },
      { name: "Purple Blotch (Fungus)", symptoms: "Water-soaked spots on leaves that turn purple with yellow borders.", prevention: "Maintain crop rotation, apply mancozeb or copper fungicides." }
    ],
    funFacts: [
      "Slicing onions releases syn-propanethial-S-oxide gas, which stimulates tear glands in eyes.",
      "Chewing parsley or rinsing with lemon juice can neutralize 'onion breath' fast.",
      "Ancient Egyptians worshipped onions, believing their concentric rings represented eternal life."
    ],
    farmToTable: [
      "Growing seeds in nursery beds for 6-8 weeks.",
      "Transplanting healthy seedlings into shallow mud furrows.",
      "Providing steady moisture and stopping irrigation when tops fall over.",
      "Harvesting by pulling bulbed onions from the soil.",
      "Windrowing (leaving onions on field for 3-5 days to dry in the sun).",
      "Cutting roots/leaves and storing in ventilated wooden crates."
    ]
  },
  {
    name: "Carrot",
    slug: "carrot",
    scientificName: "Daucus carota",
    category: "Vegetables",
    origin: "Persia (Modern-day Iran/Afghanistan)",
    description: "Carrot is a sweet, crunchy root vegetable, traditionally orange but also purple, yellow, and black, loaded with beta-carotene.",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=800",
    growingConditions: {
      temperature: "15C - 20C",
      rainfall: "45 - 60 cm",
      soilType: "Deep, stone-free loose sandy loam (to prevent split roots)",
      sunlight: "Sunny open fields"
    },
    seasonalInfo: {
      sowingSeason: "August - October (Winter crop)",
      harvestingSeason: "December - February",
      climateType: "Cool Subtropical / Temperate"
    },
    nutrition: {
      carbohydrates: 9.6,
      protein: 0.9,
      fat: 0.2,
      fiber: 2.8,
      calories: 41,
      vitamins: ["Vitamin A (Beta-carotene, extremely high)", "Vitamin K", "Vitamin B6"],
      minerals: ["Potassium", "Calcium", "Sodium"]
    },
    pestsAndDiseases: [
      { name: "Carrot Rust Fly", symptoms: "Yellowing leaves, dark tunnels dug by maggots inside the taproot.", prevention: "Use insect netting, harvest early, rotate crop beds." },
      { name: "Root Knot Nematodes", symptoms: "Galls on root fibers, stunted growth, and branching roots.", prevention: "Plant marigold rotation, solarize soil, apply bio-nematicides." }
    ],
    funFacts: [
      "Carrots were originally purple or yellow. The orange carrot was bred in the Netherlands in the 17th century to honor the House of Orange.",
      "Eating too many carrots can make your skin turn slightly orange, a harmless condition called carotenemia.",
      "Carrot seeds are so tiny that about 2,000 seeds can fit in a single teaspoon."
    ],
    farmToTable: [
      "Tilling soil deeply to remove any pebbles and debris.",
      "Sowing seeds directly in rows and thinning sprouts to 5 cm apart.",
      "Keeping soil moist but not soggy to encourage deep straight roots.",
      "Pulling mature carrots by the green tops manually.",
      "Washing off dirt with high-pressure clean water jets.",
      "Trimming greens, sorting by length, and packing in bags."
    ]
  },
  {
    name: "Chickpea",
    slug: "chickpea",
    scientificName: "Cicer arietinum",
    category: "Pulses",
    origin: "Middle East (Turkey)",
    description: "Also called Garbanzo bean, Chickpea is a nitrogen-fixing legume that provides excellent plant-based protein and dietary fiber.",
    image: "https://images.unsplash.com/photo-1585996388964-0a3fe627cf9d?q=80&w=800",
    growingConditions: {
      temperature: "15C - 25C",
      rainfall: "40 - 60 cm (Thrives on residual moisture)",
      soilType: "Well-drained clayey or sandy loam, neutral pH",
      sunlight: "Full sun, low humidity tolerant"
    },
    seasonalInfo: {
      sowingSeason: "October - November (Rabi winter)",
      harvestingSeason: "February - April",
      climateType: "Cool Dry Subtropical"
    },
    nutrition: {
      carbohydrates: 60,
      protein: 19,
      fat: 6,
      fiber: 17,
      calories: 364,
      vitamins: ["Folate (B9, high)", "Thiamin (B1)", "Vitamin B6"],
      minerals: ["Iron", "Magnesium", "Phosphorus", "Zinc", "Copper"]
    },
    pestsAndDiseases: [
      { name: "Pod Borer", symptoms: "Caterpillars feed on leaves and bore round holes in seed pods.", prevention: "Install bird perches, plant trap crops, apply Bt formulations." },
      { name: "Fusarium Wilt", symptoms: "Drooping of leaves, internal browning of stems, plant death.", prevention: "Grow wilt-resistant cultivars, rotate crop with wheat or barley." }
    ],
    funFacts: [
      "Chickpea roots host symbiotic Rhizobium bacteria that capture nitrogen from the air and enrich the soil.",
      "Chickpea flour (gram flour / besan) is a fundamental ingredient in South Asian cooking.",
      "Liquid from canned chickpeas is called aquafaba, which is a popular vegan egg white substitute."
    ],
    farmToTable: [
      "Preparing soil beds with minimal tillage to conserve moisture.",
      "Sowing chickpea seeds using drill machinery.",
      "No heavy watering needed; roots tap soil moisture from winter dew.",
      "Harvesting when pods dry out and seeds rattle inside.",
      "Harvesting manually or using combiners.",
      "Sun-drying, threshing, and cleaning to store dry pulses."
    ]
  },
  {
    name: "Green Gram",
    slug: "green-gram",
    scientificName: "Vigna radiata",
    category: "Pulses",
    origin: "India",
    description: "Commonly known as Mung Bean, Green Gram is a quick-growing pulse popular for its easily digestible protein and sprouting qualities.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Pomegranate_fruit_-_whole_and_piece_with_arils.jpg",
    growingConditions: {
      temperature: "25C - 35C",
      rainfall: "50 - 75 cm (Drought tolerant)",
      soilType: "Well-aerated sandy loam with excellent drainage",
      sunlight: "Bright sun, sensitive to waterlogging"
    },
    seasonalInfo: {
      sowingSeason: "March - April (Summer) / June (Kharif)",
      harvestingSeason: "May - June / September - October",
      climateType: "Warm Tropical / Subtropical"
    },
    nutrition: {
      carbohydrates: 62.6,
      protein: 24,
      fat: 1.2,
      fiber: 16.3,
      calories: 347,
      vitamins: ["Folate", "Thiamin (B1)", "Vitamin B5", "Vitamin B6"],
      minerals: ["Iron", "Magnesium", "Manganese", "Potassium"]
    },
    pestsAndDiseases: [
      { name: "Whitefly", symptoms: "Tiny white insects suck sap, transmit Yellow Mosaic Virus.", prevention: "Yellow sticky traps, spray neem seed kernel extract." },
      { name: "Powdery Mildew", symptoms: "White spots on leaves, leading to leaf drop and small pods.", prevention: "Sow resistant seeds, dust sulfur powder." }
    ],
    funFacts: [
      "Mung bean can mature in just 60 to 75 days, making it an ideal catch crop between major seasons.",
      "Sprouted mung beans contain significantly higher levels of Vitamin C than dry seeds.",
      "They have been cultivated in India for over 3,500 years."
    ],
    farmToTable: [
      "Ploughing fields and preparing flat beds.",
      "Sowing seeds in lines spaced 30 cm apart.",
      "Applying weeding and organic fertilizers.",
      "Picking pods manually in multiple pickings as they ripen.",
      "Threshing dry pods to release green gram seeds.",
      "Sieving, grading, and storing in airtight bags."
    ]
  },
  {
    name: "Turmeric",
    slug: "turmeric",
    scientificName: "Curcuma longa",
    category: "Spices",
    origin: "India",
    description: "Turmeric is a golden rhizome famous for its active compound Curcumin, which acts as a powerful anti-inflammatory agent and food color.",
    image: "https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?q=80&w=800",
    growingConditions: {
      temperature: "20C - 35C",
      rainfall: "150 - 250 cm (Requires high humidity)",
      soilType: "Loose, organic-rich sandy loam or clayey loam",
      sunlight: "Partial shade to full sun"
    },
    seasonalInfo: {
      sowingSeason: "May - June (Pre-monsoon showers)",
      harvestingSeason: "January - March (7-9 months cycle)",
      climateType: "Warm Tropical Wet"
    },
    nutrition: {
      carbohydrates: 65,
      protein: 8,
      fat: 3,
      fiber: 21,
      calories: 354,
      vitamins: ["Vitamin C", "Vitamin B6", "Choline"],
      minerals: ["Iron (extremely high)", "Manganese", "Potassium", "Magnesium"]
    },
    pestsAndDiseases: [
      { name: "Rhizome Rot (Oomycete)", symptoms: "Leaves turn yellow, wilt, and rhizomes become soft and decayed.", prevention: "Ensure perfect drainage, treat seed rhizomes with bio-fungicides." },
      { name: "Shoot Borer", symptoms: "Larvae bore into shoots, causing terminal leaves to dry up.", prevention: "Spray neem oil, prune affected shoots." }
    ],
    funFacts: [
      "India is the largest producer, consumer, and exporter of turmeric in the world.",
      "Turmeric is known as 'Indian Saffron' because of its bright yellow-orange color.",
      "It has been used in Ayurvedic medicine for thousands of years for healing wounds."
    ],
    farmToTable: [
      "Preparing raised beds and planting healthy mother/finger rhizomes.",
      "Mulching beds with green leaves to preserve soil moisture and organic content.",
      "Irrigating regularly and weeding during the monsoon.",
      "Digging out rhizomes when leaves dry up completely.",
      "Boiling harvested rhizomes to cure them and eliminate raw odor.",
      "Sun-drying boiled rhizomes for 10-15 days and polishing skins before grinding."
    ]
  },
  {
    name: "Chilli",
    slug: "chilli",
    scientificName: "Capsicum annuum",
    category: "Spices",
    origin: "Central / South America",
    description: "Chilli is a pungent spice fruit containing Capsaicin, which stimulates heat receptors on the tongue and is used to add heat to global dishes.",
    image: "https://images.unsplash.com/photo-1588252303782-cb80119cb665?q=80&w=800",
    growingConditions: {
      temperature: "20C - 30C (Sensitive to extreme cold/frost)",
      rainfall: "60 - 120 cm",
      soilType: "Well-drained sandy loam or black soil with pH 6.5-7.5",
      sunlight: "Abundant bright sunshine"
    },
    seasonalInfo: {
      sowingSeason: "June - July (Kharif) / Oct - Nov (Rabi)",
      harvestingSeason: "3-4 months after transplanting",
      climateType: "Warm Tropical / Warm Subtropical"
    },
    nutrition: {
      carbohydrates: 8.8,
      protein: 1.9,
      fat: 0.4,
      fiber: 1.5,
      calories: 40,
      vitamins: ["Vitamin C (extremely high in fresh chillies)", "Vitamin A", "Vitamin B6"],
      minerals: ["Potassium", "Copper", "Iron", "Magnesium"]
    },
    pestsAndDiseases: [
      { name: "Thrips", symptoms: "Leaves curl upwards, turn boat-shaped, dry up and drop.", prevention: "Spray neem oil, use sprinkler irrigation to wash thrips away." },
      { name: "Damping Off (Fungus)", symptoms: "Seedlings in nursery rot at the collar region and collapse.", prevention: "Avoid waterlogging, treat seeds with Trichoderma." }
    ],
    funFacts: [
      "The heat of chilli peppers is measured in Scoville Heat Units (SHU). The Carolina Reaper is one of the hottest.",
      "Capsaicin does not physically burn; it triggers the brain's heat sensors to simulate a burn.",
      "Birds are immune to capsaicin, which allows them to spread chilli seeds far and wide."
    ],
    farmToTable: [
      "Sprouting seeds in organic nursery beds.",
      "Transplanting young seedlings to main fields.",
      "Staking plants if loaded with fruit; picking chillies when green (for fresh) or red (for drying).",
      "Sun-drying red chillies on concrete floors for 7-10 days.",
      "Sorting dry chillies and removing stalks.",
      "Packaging whole chillies or grinding them into chilli powder."
    ]
  },
  {
    name: "Black Pepper",
    slug: "black-pepper",
    scientificName: "Piper nigrum",
    category: "Spices",
    origin: "Western Ghats, India",
    description: "Known as the King of Spices, Black Pepper is a flowering woody vine whose dried drupes provide spicy piperine compounds.",
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?q=80&w=800",
    growingConditions: {
      temperature: "23C - 32C (Requires high humidity)",
      rainfall: "150 - 250 cm",
      soilType: "Red laterite soils rich in humus and drainage",
      sunlight: "Filtered sunlight (often grown around tall trees)"
    },
    seasonalInfo: {
      sowingSeason: "June - July (Cuttings planted near supports)",
      harvestingSeason: "December - March (takes 3 years to bear)",
      climateType: "Humid Equatorial / Wet Tropical"
    },
    nutrition: {
      carbohydrates: 64,
      protein: 10,
      fat: 3.3,
      fiber: 25.3,
      calories: 251,
      vitamins: ["Vitamin K", "Vitamin A", "Vitamin E", "Folate"],
      minerals: ["Manganese (high)", "Iron", "Copper", "Calcium"]
    },
    pestsAndDiseases: [
      { name: "Foot Rot (Quick Wilt)", symptoms: "Leaves turn yellow and drop suddenly, vine decays at base.", prevention: "Ensure excellent drainage, apply Trichoderma bio-control." },
      { name: "Pollu Beetle", symptoms: "Beetles bore into tender berries, turning them hollow and black.", prevention: "Spray neem-based insecticide during berry formation." }
    ],
    funFacts: [
      "In ancient times, black pepper was so valuable it was used as currency and was referred to as 'Black Gold'.",
      "Black, green, and white pepper all come from the same plant; they are just processed differently.",
      "Pepper triggers sneezing because piperine irritates the nerve endings inside the nose."
    ],
    farmToTable: [
      "Planting vine cuttings next to supportive trees like Areca nut or Coconut.",
      "Training vines to climb up and mulching the base.",
      "Harvesting spikes when one or two berries turn red.",
      "Blanching harvested green berries in hot water to speed up enzymatic browning.",
      "Sun-drying berries for 3-5 days until they turn wrinkled and black.",
      "Sorting, destalking, and packaging whole peppercorns."
    ]
  },
  {
    name: "Almond",
    slug: "almond",
    scientificName: "Prunus dulcis",
    category: "Dry Fruits & Nuts",
    origin: "Middle East / Western Asia",
    description: "Almonds are nutrient-dense seeds of a drupe fruit, highly valued for healthy monounsaturated fats, protein, and vitamin E.",
    image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?q=80&w=800",
    growingConditions: {
      temperature: "15C - 30C (Requires cold winter rest, hot dry summers)",
      rainfall: "50 - 70 cm",
      soilType: "Deep, well-drained loamy soils, very sensitive to wet roots",
      sunlight: "Full sun, open orchards"
    },
    seasonalInfo: {
      sowingSeason: "November - January (Dormant sapling grafting)",
      harvestingSeason: "August - September (Shells split open)",
      climateType: "Mediterranean / Subtropical Dry"
    },
    nutrition: {
      carbohydrates: 21.6,
      protein: 21.2,
      fat: 49.9,
      fiber: 12.5,
      calories: 579,
      vitamins: ["Vitamin E (extremely high)", "Riboflavin (B2)", "Niacin"],
      minerals: ["Manganese", "Magnesium", "Phosphorus", "Copper", "Calcium"]
    },
    pestsAndDiseases: [
      { name: "Navel Orangeworm", symptoms: "Larvae feed on nut meats, leaving webs and waste.", prevention: "Sanitize orchard in winter by removing mummy nuts, use traps." },
      { name: "Brown Rot Blossom Blight", symptoms: "Blossoms wilt and collapse; gummy cankers form on twigs.", prevention: "Prune infected twigs, apply copper fungicides before blooms open." }
    ],
    funFacts: [
      "Almonds require honeybees for pollination. Almond pollination in California is the largest annual managed insect event.",
      "The shell of the almond is actually the pit of a fruit that looks like a green peach.",
      "Almond trees can live and produce nuts for about 20 to 25 years."
    ],
    farmToTable: [
      "Budding commercial cultivars onto robust rootstocks in orchards.",
      "Relying on bees to pollinate the pink-white spring blossoms.",
      "Watering via micro-sprinklers during dry summer fruit swelling.",
      "Shaking the tree trunk mechanically to drop split-hull almonds to the ground.",
      "Allowing nuts to dry on orchard soil for a week.",
      "De-hulling, cracking open shells, and pasteurizing raw almonds."
    ]
  },
  {
    name: "Cashew",
    slug: "cashew",
    scientificName: "Anacardium occidentale",
    category: "Dry Fruits & Nuts",
    origin: "Brazil",
    description: "Cashew nuts grow beneath a fleshy pear-like accessory fruit (cashew apple). The nut is enclosed in a hard shell containing toxic cardol oil.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800",
    growingConditions: {
      temperature: "20C - 30C (Cannot tolerate frost)",
      rainfall: "100 - 200 cm (Very adaptable to poor soils)",
      soilType: "Deep sandy soils or lateritic soils, excellent drainage",
      sunlight: "Bright direct sunlight"
    },
    seasonalInfo: {
      sowingSeason: "June - July (Sapling planting)",
      harvestingSeason: "February - May (When apples fall)",
      climateType: "Tropical Coastal Wet & Dry"
    },
    nutrition: {
      carbohydrates: 30,
      protein: 18,
      fat: 44,
      fiber: 3.3,
      calories: 553,
      vitamins: ["Vitamin K", "Vitamin B6", "Thiamin"],
      minerals: ["Copper (extremely high)", "Magnesium", "Zinc", "Iron", "Selenium"]
    },
    pestsAndDiseases: [
      { name: "Tea Mosquito Bug", symptoms: "Sucks sap from young shoots and apples, leaving black necrotic spots.", prevention: "Prune dry twigs, spray bio-pesticides during flushing." },
      { name: "Root & Stem Borer", symptoms: "Frass at stem base, yellowing leaves, tree collapses.", prevention: "Clean the collar region, apply neem cake, plug borer holes." }
    ],
    funFacts: [
      "The cashew apple is highly juicy and rich in Vitamin C, but fermentable, often used to make 'Feni' in Goa.",
      "Cashew shells contain urushiol, the same irritating chemical found in poison ivy; hence cashews are never sold raw in shells.",
      "A cashew nut is technically a seed growing on the outside of the cashew apple."
    ],
    farmToTable: [
      "Planting soft-wood grafted cashew saplings.",
      "Pruning trees to form a wide canopy.",
      "Gathering fallen fruits containing cashew apple and seed.",
      "Detaching cashew nuts from the juicy apples.",
      "Roasting nuts in shells to neutralize urushiol oil.",
      "Shelling manually using safety shields, peeling the thin testa layer, and grading."
    ]
  },
  {
    name: "Coconut",
    slug: "coconut",
    scientificName: "Cocos nucifera",
    category: "Dry Fruits & Nuts",
    origin: "Indo-Malaya / Pacific Islands",
    description: "The 'Tree of Life', Coconut provides refreshing water, rich kernel meat, structural fiber, and oil, thriving in tropical shorelines.",
    image: "https://images.unsplash.com/photo-1525203135335-74d292fc8d9c?q=80&w=800",
    growingConditions: {
      temperature: "22C - 32C",
      rainfall: "130 - 230 cm (High soil humidity required)",
      soilType: "Sandy, loamy, or alluvial soils near coastal drainage",
      sunlight: "Abundant sunshine, wind-tolerant"
    },
    seasonalInfo: {
      sowingSeason: "June - July (Pre-monsoon seedling planting)",
      harvestingSeason: "Year-round (harvesters climb trees every 45 days)",
      climateType: "Tropical Humid Marine"
    },
    nutrition: {
      carbohydrates: 15,
      protein: 3.3,
      fat: 33.5,
      fiber: 9,
      calories: 354,
      vitamins: ["Vitamin C", "Folate", "Thiamin"],
      minerals: ["Manganese (high)", "Copper", "Iron", "Potassium", "Selenium"]
    },
    pestsAndDiseases: [
      { name: "Rhinoceros Beetle", symptoms: "V-shaped cuts on leaves, damage to the growing tip.", prevention: "Place neem cake in leaf axils, set up pheromone traps." },
      { name: "Bud Rot (Fungus)", symptoms: "Withered heart leaf, rotting of the growing bud, foul smell.", prevention: "Improve drainage, spray Bordeaux mixture on crown." }
    ],
    funFacts: [
      "A coconut can float long distances across oceans and sprout once it washes ashore on sandy beaches.",
      "Coir (coconut husk fiber) is used to make ropes, mats, brushes, and soil-less gardening medium.",
      "Every part of the coconut palm is usable, making it a sustainable resource."
    ],
    farmToTable: [
      "Selecting matured seed coconuts and sprouting them in nurseries.",
      "Planting sprouted nuts in wide pits with salt and organic manure.",
      "Watering palms regularly, especially during dry seasons.",
      "Harvesting coconuts using long bamboo poles or climbing manually.",
      "De-husking to separate the fibrous outer shell from the hard inner nut.",
      "Cracking open to extract water and scraping the white kernel."
    ]
  },
  {
    name: "Groundnut",
    slug: "groundnut",
    scientificName: "Arachis hypogaea",
    category: "Dry Fruits & Nuts",
    origin: "South America (Paraguay/Brazil)",
    description: "Also called peanut, Groundnut is a unique legume that flowers above ground but pushes its seed pods under the soil to mature.",
    image: "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?q=80&w=800",
    growingConditions: {
      temperature: "22C - 30C",
      rainfall: "50 - 100 cm",
      soilType: "Loose, sandy loam (so flower pegs can easily penetrate the soil)",
      sunlight: "Warm, full sun"
    },
    seasonalInfo: {
      sowingSeason: "June - July (Rainfed Kharif) / Nov (Irrigated Rabi)",
      harvestingSeason: "October - November / March - April",
      climateType: "Semi-Arid Tropical"
    },
    nutrition: {
      carbohydrates: 16.1,
      protein: 25.8,
      fat: 49.2,
      fiber: 8.5,
      calories: 567,
      vitamins: ["Niacin (B3, high)", "Folate (B9)", "Vitamin E"],
      minerals: ["Manganese", "Magnesium", "Phosphorus", "Copper", "Zinc"]
    },
    pestsAndDiseases: [
      { name: "Red Hairy Caterpillar", symptoms: "Larvae defoliate the entire crop during early stages.", prevention: "Dig trenches around fields, set up light traps to catch moths." },
      { name: "Tikka Leaf Spot (Fungus)", symptoms: "Circular dark brown spots on leaves, causing premature defoliation.", prevention: "Rotate crop, spray carbendazim or copper oxychloride." }
    ],
    funFacts: [
      "After pollination, the flower stem elongates, bends down, and pushes into the ground to grow the peanut pod. This process is called geocarpy.",
      "Groundnuts are not true nuts; they are dry edible seeds of a legume plant.",
      "George Washington Carver discovered over 300 uses for peanuts, including cosmetics and plastics."
    ],
    farmToTable: [
      "Sowing groundnut seeds (kernels) in loose, sandy ridges.",
      "Pegging process: flowers pollinate and bend into the soil.",
      "Keeping soil friable so pods can develop easily.",
      "Pulling up the entire plant to expose the underground pods.",
      "Curing (sun-drying) the plants on fields for 3-5 days.",
      "Stripping pods from vines, shelling to extract kernels, and roasting or oil pressing."
    ]
  },
  {
    name: "Tea",
    slug: "tea",
    scientificName: "Camellia sinensis",
    category: "Plantation Crops",
    origin: "Southwest China",
    description: "An aromatic evergreen shrub whose young leaves and buds are harvested and cured to produce the world's most consumed beverage after water.",
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=800",
    growingConditions: {
      temperature: "15C - 30C",
      rainfall: "150 - 250 cm (Continuous drizzle, hates water pooling)",
      soilType: "Acidic, deep, well-drained organic forest soils, high slopes",
      sunlight: "Mild sun, high mist/fog humidity"
    },
    seasonalInfo: {
      sowingSeason: "June - July (Cuttings planted in shaded terraces)",
      harvestingSeason: "Year-round (plucking leaves every 7-10 days)",
      climateType: "Humid Subtropical Highland"
    },
    nutrition: {
      carbohydrates: 0.2,
      protein: 0.1,
      fat: 0,
      fiber: 0,
      calories: 1, // brewed tea has minimal calories
      vitamins: ["Vitamin C", "Riboflavin (B2)", "Folate"],
      minerals: ["Fluoride", "Manganese", "Potassium (Rich in catechins & antioxidants)"]
    },
    pestsAndDiseases: [
      { name: "Tea Mosquito Bug", symptoms: "Brown spots on tender leaves, curling and dry shoots.", prevention: "Spray neem oil, release biocontrol agents like reduviid bugs." },
      { name: "Red Rust (Algal disease)", symptoms: "Orange-yellow spots on leaves and branches, stem cracking.", prevention: "Improve drainage, prune low-hanging branches, spray copper fungicides." }
    ],
    funFacts: [
      "Black, green, oolong, white, and pu-erh tea all come from the same Camellia sinensis plant. The difference lies in oxidation.",
      "Tea was discovered accidentally in 2737 BC when Chinese Emperor Shennong drank water with wild tea leaves blown into it.",
      "Darjeeling Tea in India is often called the 'Champagne of Teas' due to its unique muscatel flavor."
    ],
    farmToTable: [
      "Propagating premium clones in nurseries and planting on terraced hillsides.",
      "Pruning bushes regularly to keep them at waist height (plucking table).",
      "Handpicking 'two leaves and a bud' by skilled pluckers.",
      "Withering leaves in factories to reduce moisture.",
      "Rolling leaves to release essential oils, fermenting (for black tea), and drying in ovens.",
      "Sorting by leaf size (grading) and packaging in tea chests."
    ]
  },
  {
    name: "Coffee",
    slug: "coffee",
    scientificName: "Coffea arabica / canephora",
    category: "Plantation Crops",
    origin: "Ethiopia (Kaffa Highlands)",
    description: "Coffee is an evergreen shrub producing red cherries containing two seeds (coffee beans) that are roasted to create a stimulating caffeine beverage.",
    image: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?q=80&w=800",
    growingConditions: {
      temperature: "15C - 25C (Arabica) / 20C - 30C (Robusta)",
      rainfall: "150 - 200 cm (Dry spell needed before flowering)",
      soilType: "Deep, fertile volcanic loam, high organic matter",
      sunlight: "Shade-loving (grown under multi-tier forest canopies)"
    },
    seasonalInfo: {
      sowingSeason: "June - September (Seedlings transplanted in shade pits)",
      harvestingSeason: "November - January (Robusta harvests drag into March)",
      climateType: "Tropical Highland / Subtropical Monsoon"
    },
    nutrition: {
      carbohydrates: 0,
      protein: 0.1,
      fat: 0,
      fiber: 0,
      calories: 2, // black coffee has trace calories
      vitamins: ["Niacin (B3)", "Riboflavin (B2)", "Pantothenic Acid (B5)"],
      minerals: ["Potassium", "Magnesium", "Manganese (Rich in caffeine and chlorogenic acid)"]
    },
    pestsAndDiseases: [
      { name: "Coffee Berry Borer", symptoms: "Tiny beetles bore holes directly in coffee berries, damaging beans.", prevention: "Install alcohol traps, collect all leftover berries during harvest." },
      { name: "Coffee Leaf Rust (Fungus)", symptoms: "Yellow-orange powdery spots under leaves, causing them to fall.", prevention: "Plant rust-resistant cultivars, spray copper oxychloride fungicides." }
    ],
    funFacts: [
      "Legend says coffee was discovered by an Ethiopian goat-herd named Kaldi, who noticed his goats became energetic after eating red coffee berries.",
      "Coffee beans are actually seeds of a fruit called the coffee cherry.",
      "Arabica coffee has a smoother taste, while Robusta coffee contains double the caffeine and is hardier."
    ],
    farmToTable: [
      "Growing seedlings under shaded green nurseries.",
      "Transplanting into shade-wood forest plantations.",
      "Harvesting only ripe bright-red coffee cherries by hand-stripping.",
      "Processing: Wet pulping to remove fruit skin, fermenting, and drying parchment beans.",
      "Hulling dried beans to get green coffee beans.",
      "Roasting green beans at 200C to release aroma, grinding, and brewing."
    ]
  },
  {
    name: "Mint",
    slug: "mint",
    scientificName: "Mentha spicata",
    category: "Herbs",
    origin: "Mediterranean Region",
    description: "Mint is a fast-growing aromatic herb known for its cooling menthol flavor, used globally in culinary, medicinal, and hygiene products.",
    image: "https://images.unsplash.com/photo-1532980400857-e8d9d275a878?q=80&w=800",
    growingConditions: {
      temperature: "15C - 25C (Frost-tolerant)",
      rainfall: "80 - 110 cm (Requires damp soil)",
      soilType: "Rich, moist, well-drained clay loam with high organic matter",
      sunlight: "Partial shade to full sun"
    },
    seasonalInfo: {
      sowingSeason: "February - March (Spring planting of runners)",
      harvestingSeason: "Year-round (weekly clippings)",
      climateType: "Temperate / Moist Subtropical"
    },
    nutrition: {
      carbohydrates: 8,
      protein: 3.8,
      fat: 0.9,
      fiber: 8,
      calories: 70,
      vitamins: ["Vitamin A (High)", "Vitamin C", "Folate"],
      minerals: ["Iron (High)", "Manganese", "Calcium", "Magnesium"]
    },
    pestsAndDiseases: [
      { name: "Mint Rust (Fungus)", symptoms: "Orange-brown dusty spots on stems and leaves, leading to leaf drop.", prevention: "Water at the roots to keep leaves dry, remove infected plants." },
      { name: "Spider Mites", symptoms: "Fine webbing on leaves, yellow speckling, leaves turn bronze.", prevention: "Spray leaves with water spray to dislodge mites, apply insecticidal soap." }
    ],
    funFacts: [
      "Mint spreads rapidly through underground stems called runners or stolons, and can quickly take over a garden.",
      "Menthol, the active compound in mint, tricks the brain into feeling a cold sensation.",
      "Ancient Romans used mint to freshen their breath and rubbed tables with mint to welcome guests."
    ],
    farmToTable: [
      "Planting stolons or cuttings in damp, fertile beds.",
      "Weeding frequently and ensuring soil remains continuously moist.",
      "Trimming flower buds to keep leaves tender and aromatic.",
      "Harvesting sprigs early in the morning for maximum oil content.",
      "Washing in ice-cold water to maintain freshness.",
      "Selling fresh bundles or drying leaves for tea and spices."
    ]
  },

  //  NEW FRUITS 
  {
    name: "Grapes",
    slug: "grapes",
    scientificName: "Vitis vinifera",
    category: "Fruits",
    origin: "Near East / Mediterranean",
    description: "Grapes are small, juicy berries that grow in clusters on woody vines. Used fresh, dried as raisins, or fermented into wine and juice.",
    image: "https://images.unsplash.com/photo-1506802913710-b2037bab32d3?q=80&w=800",
    growingConditions: { temperature: "15C - 35C", rainfall: "50 - 90 cm", soilType: "Well-drained sandy loam or gravelly soil", sunlight: "Full sun, at least 7 hours daily" },
    seasonalInfo: { sowingSeason: "January - February (Cuttings)", harvestingSeason: "June - September", climateType: "Mediterranean / Subtropical" },
    nutrition: { carbohydrates: 17, protein: 0.7, fat: 0.2, fiber: 0.9, calories: 62, vitamins: ["Vitamin C", "Vitamin K", "Vitamin B6"], minerals: ["Potassium", "Copper", "Manganese"] },
    pestsAndDiseases: [{ name: "Downy Mildew", symptoms: "Yellow oily spots on leaves with white fuzz beneath", prevention: "Spray copper-based fungicides, ensure airflow" }],
    funFacts: ["There are over 10,000 varieties of grapes worldwide.", "Grapes are 80% water by weight.", "It takes about 600 grapes to make one bottle of wine."],
    farmToTable: ["Planting dormant cuttings on trellises", "Training vines along wire supports", "Pruning in winter to maximize fruit yield", "Hand-harvesting bunches at peak ripeness", "Sorting and cold storage or pressing for juice"]
  },
  {
    name: "Papaya",
    slug: "papaya",
    scientificName: "Carica papaya",
    category: "Fruits",
    origin: "Mexico / Central America",
    description: "Papaya is a fast-growing tropical fruit tree with large, orange-fleshed fruits containing black seeds. Rich in digestive enzyme papain.",
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=800",
    growingConditions: { temperature: "22C - 35C", rainfall: "150 - 200 cm", soilType: "Rich, well-drained sandy loam", sunlight: "Full tropical sun" },
    seasonalInfo: { sowingSeason: "June - July", harvestingSeason: "Year-round (9 months after planting)", climateType: "Hot Humid Tropical" },
    nutrition: { carbohydrates: 11, protein: 0.5, fat: 0.3, fiber: 1.7, calories: 43, vitamins: ["Vitamin C (very high)", "Vitamin A", "Folate"], minerals: ["Potassium", "Magnesium", "Calcium"] },
    pestsAndDiseases: [{ name: "Papaya Ringspot Virus", symptoms: "Mosaic patterns on leaves, ring spots on fruits", prevention: "Use virus-free seeds, control aphid vectors" }],
    funFacts: ["Papain enzyme in papaya is used as a meat tenderizer.", "Papaya trees can produce fruit within 6-9 months of planting.", "Christopher Columbus called it the fruit of the angels."],
    farmToTable: ["Direct seed sowing or transplanting seedlings", "Staking young plants against wind", "Harvesting when skin turns yellow-green", "Ripening at room temperature", "Selling fresh or processing into juice"]
  },
  {
    name: "Pineapple",
    slug: "pineapple",
    scientificName: "Ananas comosus",
    category: "Fruits",
    origin: "South America (Brazil / Paraguay)",
    description: "Pineapple is a tropical fruit that grows on low-lying plants with a spiky crown. Known for its sweet-tart flavour and digestive enzyme bromelain.",
    image: "https://images.unsplash.com/photo-1490885578174-acda8905c2c6?q=80&w=800",
    growingConditions: { temperature: "20C - 30C", rainfall: "100 - 150 cm", soilType: "Sandy loam with excellent drainage", sunlight: "Full sun, drought tolerant" },
    seasonalInfo: { sowingSeason: "Year-round (from crowns/slips)", harvestingSeason: "14-18 months after planting", climateType: "Tropical / Subtropical" },
    nutrition: { carbohydrates: 13, protein: 0.5, fat: 0.1, fiber: 1.4, calories: 50, vitamins: ["Vitamin C", "Vitamin B6", "Thiamin"], minerals: ["Manganese (very high)", "Potassium", "Copper"] },
    pestsAndDiseases: [{ name: "Mealybugs", symptoms: "White cottony masses, stunted plant growth", prevention: "Use biological controls, neem oil sprays" }],
    funFacts: ["A pineapple plant produces only one pineapple per year.", "Pineapples are made up of individual berries fused around a central core.", "Bromelain in pineapple can dissolve proteins including gelatin."],
    farmToTable: ["Planting crowns or ratoon suckers in rows", "Mulching to conserve moisture", "Forcing flowering with ethylene gas", "Harvesting by cutting the peduncle", "Processing into canned slices, juice, or fresh packs"]
  },
  {
    name: "Watermelon",
    slug: "watermelon",
    scientificName: "Citrullus lanatus",
    category: "Fruits",
    origin: "West Africa (Kalahari Desert)",
    description: "Watermelon is a large, refreshing summer fruit with bright red flesh and high water content (92%), grown on trailing vines.",
    image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?q=80&w=800",
    growingConditions: { temperature: "25C - 35C", rainfall: "40 - 60 cm (Irrigation needed)", soilType: "Sandy loam with good drainage", sunlight: "Full intense sun" },
    seasonalInfo: { sowingSeason: "February - March / June - July", harvestingSeason: "May - June / September - October", climateType: "Hot Dry / Semi-arid" },
    nutrition: { carbohydrates: 7.6, protein: 0.6, fat: 0.2, fiber: 0.4, calories: 30, vitamins: ["Vitamin C", "Vitamin A", "Vitamin B6"], minerals: ["Potassium", "Magnesium", "Lycopene"] },
    pestsAndDiseases: [{ name: "Fusarium Wilt", symptoms: "Yellowing and wilting of vines, brown vascular tissue", prevention: "Crop rotation, resistant varieties, soil solarization" }],
    funFacts: ["Watermelons are 92% water.", "The heaviest watermelon ever recorded weighed 159 kg.", "Both the flesh and rind of watermelon are edible."],
    farmToTable: ["Sowing seeds in hills", "Training vines along the field", "Pollination by bees in 30 days", "Thumping test to judge ripeness", "Harvesting and shipping in padded crates"]
  },
  {
    name: "Guava",
    slug: "guava",
    scientificName: "Psidium guajava",
    category: "Fruits",
    origin: "Mexico / Central America",
    description: "Guava is a tropical fruit with pink or white flesh, extremely high in Vitamin C  4 more than an orange. Hardy and drought-tolerant tree.",
    image: "https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?q=80&w=800",
    growingConditions: { temperature: "23C - 28C", rainfall: "100 - 200 cm", soilType: "Tolerates varied soils, prefers sandy loam", sunlight: "Full sun" },
    seasonalInfo: { sowingSeason: "Year-round planting", harvestingSeason: "July - October / January - March", climateType: "Tropical / Subtropical" },
    nutrition: { carbohydrates: 14, protein: 2.6, fat: 1, fiber: 5.4, calories: 68, vitamins: ["Vitamin C (228mg  4 orange)", "Vitamin A", "Folate"], minerals: ["Potassium", "Manganese", "Magnesium"] },
    pestsAndDiseases: [{ name: "Fruit Fly", symptoms: "Maggots inside fruits, premature fruit drop", prevention: "Bagging fruits, methyl eugenol traps" }],
    funFacts: ["Guava leaves are brewed as medicinal tea to control blood sugar.", "Guava has more Vitamin C than oranges by weight.", "It is one of the most common street fruits in India."],
    farmToTable: ["Propagating via air layering or seeds", "Pruning to manage height and yield", "Harvesting firm-ripe fruits by hand", "Sorting by size and pack in ventilated boxes", "Selling fresh or processing into juice and jam"]
  },
  {
    name: "Pomegranate",
    slug: "pomegranate",
    scientificName: "Punica granatum",
    category: "Fruits",
    origin: "Iran / Northern India",
    description: "Pomegranate is a drought-tolerant fruit shrub with jewel-like arils (seeds) packed with antioxidants, renowned for its deep red juice.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Pomegranate_fruit_-_whole_and_piece_with_arils.jpg",
    growingConditions: { temperature: "25C - 38C", rainfall: "50 - 75 cm (drought tolerant)", soilType: "Sandy loam to heavy clay, pH 5.5-7", sunlight: "Full sun" },
    seasonalInfo: { sowingSeason: "January - March (Cuttings)", harvestingSeason: "September - February", climateType: "Arid / Semi-arid Mediterranean" },
    nutrition: { carbohydrates: 19, protein: 1.7, fat: 1.2, fiber: 4, calories: 83, vitamins: ["Vitamin C", "Vitamin K", "Folate"], minerals: ["Potassium", "Copper", "Manganese"] },
    pestsAndDiseases: [{ name: "Anar Butterfly", symptoms: "Caterpillar bores into fruit causing rot", prevention: "Bag developing fruits, spray neem oil" }],
    funFacts: ["A single pomegranate contains up to 1,000 arils.", "Pomegranate juice has 3 the antioxidant activity of red wine.", "In many cultures, it symbolizes prosperity and fertility."],
    farmToTable: ["Planting hardwood cuttings", "Drip irrigation in dry spells", "Harvesting when skin turns leathery red", "Sorting and de-ariling for juice processing", "Cold storage extends shelf life to 6 months"]
  },
  {
    name: "Strawberry",
    slug: "strawberry",
    scientificName: "Fragaria  ananassa",
    category: "Fruits",
    origin: "France (hybrid of North and South American species)",
    description: "Strawberry is a low-growing perennial plant producing bright red, heart-shaped fruits with a sweet fragrance, popular worldwide.",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=800",
    growingConditions: { temperature: "15C - 25C", rainfall: "60 - 80 cm", soilType: "Sandy loam, slightly acidic pH 5.5-6.5", sunlight: "Full sun, 6-8 hours" },
    seasonalInfo: { sowingSeason: "September - October (Runners)", harvestingSeason: "February - April", climateType: "Cool Temperate / Subtropical Winter" },
    nutrition: { carbohydrates: 7.7, protein: 0.7, fat: 0.3, fiber: 2, calories: 33, vitamins: ["Vitamin C (very high)", "Folate", "Vitamin B6"], minerals: ["Manganese", "Potassium", "Magnesium"] },
    pestsAndDiseases: [{ name: "Gray Mold (Botrytis)", symptoms: "Fuzzy grey mold on fruits, rapid rotting", prevention: "Remove infected fruits, avoid overhead irrigation" }],
    funFacts: ["Strawberries are the only fruit with seeds on the outside.", "An average strawberry has 200 seeds.", "They are members of the rose family."],
    farmToTable: ["Planting runners in raised beds", "Mulching with straw to prevent soil splash", "Hand-picking ripe fruits every 2-3 days", "Pre-cooling before packing to extend shelf life", "Direct sale or processing into jam"]
  },
  {
    name: "Lemon",
    slug: "lemon",
    scientificName: "Citrus limon",
    category: "Fruits",
    origin: "Northeast India / China",
    description: "Lemon is a citrus fruit valued for its sharp acidic juice and aromatic zest, rich in Vitamin C and widely used in culinary and medicinal applications.",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Lemon.jpg",
    growingConditions: { temperature: "15C - 30C", rainfall: "75 - 100 cm", soilType: "Well-drained sandy loam", sunlight: "Full sun" },
    seasonalInfo: { sowingSeason: "June - July or February - March", harvestingSeason: "Year-round with two peaks", climateType: "Subtropical / Mediterranean" },
    nutrition: { carbohydrates: 9.3, protein: 1.1, fat: 0.3, fiber: 2.8, calories: 29, vitamins: ["Vitamin C (high)", "Vitamin B6", "Folate"], minerals: ["Potassium", "Calcium", "Iron"] },
    pestsAndDiseases: [{ name: "Citrus Canker", symptoms: "Raised corky lesions on leaves, fruits, and stems", prevention: "Copper sprays, remove infected material" }],
    funFacts: ["Lemons can stay fresh on the tree for up to 6 months.", "A lemon contains more sugar than a strawberry.", "Ancient Romans used lemons as an antidote to all poisons."],
    farmToTable: ["Propagating from budded rootstock", "Irrigation during dry summer", "Harvesting year-round when fruits are plump", "Waxing and grading for retail", "Processing into juice, preserved lemons, and essential oil"]
  },
  {
    name: "Litchi",
    slug: "litchi",
    scientificName: "Litchi chinensis",
    category: "Fruits",
    origin: "Southern China",
    description: "Litchi is a tropical fruit with a rough red shell enclosing sweet, translucent white flesh. Famous for its floral fragrance and juicy texture.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Litchi_chinensis190714mx.jpg/1280px-Litchi_chinensis190714mx.jpg",
    growingConditions: { temperature: "20C - 35C", rainfall: "150 - 200 cm", soilType: "Deep fertile loam", sunlight: "Full sun with cool dry winters to induce flowering" },
    seasonalInfo: { sowingSeason: "Air-layering in July - August", harvestingSeason: "May - June", climateType: "Subtropical with distinct winter" },
    nutrition: { carbohydrates: 16.5, protein: 0.8, fat: 0.4, fiber: 1.3, calories: 66, vitamins: ["Vitamin C (very high)", "Vitamin B2", "Vitamin B6"], minerals: ["Potassium", "Copper", "Phosphorus"] },
    pestsAndDiseases: [{ name: "Litchi Mite", symptoms: "Hairy brown galls on leaves, called erinose mite damage", prevention: "Spray sulphur during new leaf flush" }],
    funFacts: ["China produces over 70% of the world's litchi.", "Litchi must be eaten the same day it is picked for best flavour.", "The fruit is mentioned in Chinese literature dating back to 2000 BC."],
    farmToTable: ["Air-layering mother trees for planting", "Pruning to control canopy", "Harvesting bunches when shells turn bright red", "Cooling immediately after harvest", "Selling fresh clusters or drying into 'litchi nuts'"]
  },

  //  NEW VEGETABLES 
  {
    name: "Spinach",
    slug: "spinach",
    scientificName: "Spinacia oleracea",
    category: "Vegetables",
    origin: "Ancient Persia (Iran)",
    description: "Spinach is a leafy green vegetable packed with iron, calcium, and vitamins. Quick-growing cool-season crop eaten raw or cooked.",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=800",
    growingConditions: { temperature: "10C - 20C", rainfall: "40 - 60 cm", soilType: "Fertile, moist, well-drained loam", sunlight: "Partial to full sun" },
    seasonalInfo: { sowingSeason: "October - November / February - March", harvestingSeason: "30-45 days after sowing", climateType: "Cool Temperate" },
    nutrition: { carbohydrates: 3.6, protein: 2.9, fat: 0.4, fiber: 2.2, calories: 23, vitamins: ["Vitamin K (very high)", "Vitamin A", "Folate", "Vitamin C"], minerals: ["Iron", "Calcium", "Magnesium", "Potassium"] },
    pestsAndDiseases: [{ name: "Downy Mildew", symptoms: "Yellow patches on upper leaf, grey mold below", prevention: "Avoid overhead watering, use resistant varieties" }],
    funFacts: ["Spinach was the first vegetable to be sold frozen.", "The body absorbs more iron from spinach when eaten with Vitamin C foods.", "Popeye made spinach famous worldwide."],
    farmToTable: ["Direct sowing in rows 15cm apart", "Thinning seedlings to allow air circulation", "Cutting outer leaves first to extend harvest", "Washing in cold water and air drying", "Selling fresh bundles or processing for frozen packs"]
  },
  {
    name: "Brinjal",
    slug: "brinjal",
    scientificName: "Solanum melongena",
    category: "Vegetables",
    origin: "South Asia / India",
    description: "Also known as Eggplant or Aubergine, Brinjal is a purple-skinned vegetable used extensively in Asian, Mediterranean, and Middle-Eastern cooking.",
    image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?q=80&w=800",
    growingConditions: { temperature: "22C - 32C", rainfall: "60 - 90 cm", soilType: "Sandy loam with organic matter", sunlight: "Full sun, warm climate" },
    seasonalInfo: { sowingSeason: "June - July / January - February", harvestingSeason: "75-90 days after transplanting", climateType: "Tropical / Subtropical" },
    nutrition: { carbohydrates: 5.9, protein: 1, fat: 0.2, fiber: 3, calories: 25, vitamins: ["Vitamin B6", "Folate", "Vitamin K"], minerals: ["Potassium", "Manganese", "Copper"] },
    pestsAndDiseases: [{ name: "Shoot & Fruit Borer", symptoms: "Drooping of terminal shoots, bored fruits with frass", prevention: "Pheromone traps, neem spray, Bt application" }],
    funFacts: ["Brinjal is botanically a berry.", "India produces 27% of the world's brinjal.", "Over 770 varieties exist across Asia."],
    farmToTable: ["Nursery sowing and transplanting after 4 weeks", "Staking tall plants", "Harvesting glossy immature fruits for best texture", "Sorting by size and colour", "Local market sale or processing into pickles"]
  },
  {
    name: "Cauliflower",
    slug: "cauliflower",
    scientificName: "Brassica oleracea var. botrytis",
    category: "Vegetables",
    origin: "Mediterranean / Asia Minor",
    description: "Cauliflower is a cool-season brassica with a white, tightly packed curd (head) of undeveloped flower buds. Highly versatile in the kitchen.",
    image: "https://images.unsplash.com/photo-1568584711271-6bf2c1ebb5ff?q=80&w=800",
    growingConditions: { temperature: "15C - 20C", rainfall: "40 - 60 cm", soilType: "Fertile, deep, well-drained loam", sunlight: "Full sun, cool conditions" },
    seasonalInfo: { sowingSeason: "September - October", harvestingSeason: "December - February", climateType: "Cool Temperate / Subtropical Winter" },
    nutrition: { carbohydrates: 5, protein: 1.9, fat: 0.3, fiber: 2, calories: 25, vitamins: ["Vitamin C", "Vitamin K", "Folate", "Vitamin B6"], minerals: ["Potassium", "Phosphorus", "Manganese"] },
    pestsAndDiseases: [{ name: "Diamond-back Moth", symptoms: "Ragged holes in leaves, small green caterpillars", prevention: "Bt sprays, intercrop with coriander" }],
    funFacts: ["Cauliflower comes in purple, green, and orange varieties too.", "It is a member of the same species as broccoli, cabbage, and kale.", "The curd is a mass of hundreds of compressed flower buds."],
    farmToTable: ["Raising seedlings in nursery for 4 weeks", "Transplanting into prepared beds with compost", "Blanching  tying leaves to protect white curds", "Harvesting firm curds before florets open", "Packing in newspaper and selling fresh"]
  },
  {
    name: "Peas",
    slug: "peas",
    scientificName: "Pisum sativum",
    category: "Vegetables",
    origin: "Central Asia / Near East",
    description: "Garden peas are cool-season legume crops producing round green seeds in pods. A popular vegetable and animal feed crop worldwide.",
    image: "https://images.unsplash.com/photo-1587486913049-53fc88980cfc?q=80&w=800",
    growingConditions: { temperature: "10C - 18C", rainfall: "60 - 90 cm", soilType: "Well-drained sandy loam", sunlight: "Full sun" },
    seasonalInfo: { sowingSeason: "October - November", harvestingSeason: "January - March", climateType: "Cool Winter / Temperate" },
    nutrition: { carbohydrates: 14, protein: 5.4, fat: 0.4, fiber: 5.7, calories: 81, vitamins: ["Vitamin K", "Vitamin C", "Thiamin", "Folate"], minerals: ["Iron", "Manganese", "Phosphorus", "Zinc"] },
    pestsAndDiseases: [{ name: "Pea Aphid", symptoms: "Curled leaves, sticky honeydew, yellowing plants", prevention: "Spray neem, introduce ladybird beetles" }],
    funFacts: ["Peas were one of the first plants cultivated by humans  10,000 years ago.", "Frozen peas retain nutrients better than fresh store peas.", "Gregor Mendel used pea plants to discover the laws of genetics."],
    farmToTable: ["Direct sowing in cooled soil", "Providing stick supports for climbing vines", "Harvesting pods when plump but still tender", "Shelling or processing into frozen peas", "Selling fresh, dried or frozen"]
  },
  {
    name: "Cucumber",
    slug: "cucumber",
    scientificName: "Cucumis sativus",
    category: "Vegetables",
    origin: "South Asia (India)",
    description: "Cucumber is a cool, refreshing creeping vine vegetable with high water content. Used raw in salads, pickled, or in skincare.",
    image: "https://images.unsplash.com/photo-1587411768638-ec71f8e33b78?q=80&w=800",
    growingConditions: { temperature: "20C - 30C", rainfall: "60 - 80 cm", soilType: "Sandy loam with organic matter", sunlight: "Full sun" },
    seasonalInfo: { sowingSeason: "February - March / June - July", harvestingSeason: "45-60 days after sowing", climateType: "Warm Tropical / Subtropical" },
    nutrition: { carbohydrates: 3.6, protein: 0.7, fat: 0.1, fiber: 0.5, calories: 16, vitamins: ["Vitamin K", "Vitamin C", "Vitamin B5"], minerals: ["Potassium", "Magnesium", "Manganese"] },
    pestsAndDiseases: [{ name: "Powdery Mildew", symptoms: "White powder coating on leaves", prevention: "Baking soda spray, proper spacing for airflow" }],
    funFacts: ["Cucumbers are 96% water.", "Placing cucumber slices on eyes reduces puffiness due to cooling effect.", "Ancient Egyptians, Greeks, and Romans ate cucumbers regularly."],
    farmToTable: ["Sowing seeds in hills with compost", "Training vines on vertical trellis to save space", "Harvesting every 2 days to encourage new fruits", "Washing and grading by size", "Fresh sale or processing into pickles"]
  },
  {
    name: "Garlic",
    slug: "garlic",
    scientificName: "Allium sativum",
    category: "Vegetables",
    origin: "Central Asia",
    description: "Garlic is a pungent underground bulb made of individual cloves, essential in cuisines worldwide and prized for its antimicrobial medicinal properties.",
    image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?q=80&w=800",
    growingConditions: { temperature: "12C - 24C", rainfall: "60 - 80 cm", soilType: "Well-drained, loose sandy loam", sunlight: "Full sun" },
    seasonalInfo: { sowingSeason: "October - November", harvestingSeason: "March - May", climateType: "Cool Winter / Semi-arid" },
    nutrition: { carbohydrates: 33, protein: 6.4, fat: 0.5, fiber: 2.1, calories: 149, vitamins: ["Vitamin C", "Vitamin B6", "Thiamin"], minerals: ["Manganese (very high)", "Selenium", "Phosphorus", "Calcium"] },
    pestsAndDiseases: [{ name: "Purple Blotch", symptoms: "Purple-bordered lesions on leaves", prevention: "Crop rotation, reduce humidity, apply fungicides" }],
    funFacts: ["Garlic has been used as medicine for 7,000 years.", "Ancient Egyptians worshipped garlic and buried it with their dead.", "Allicin is the compound in garlic responsible for its health benefits."],
    farmToTable: ["Planting individual cloves in furrows", "Earthing up as plants grow", "Harvesting when lower leaves dry up", "Curing in shade for 2-3 weeks", "Braiding into bunches or peeling for packed garlic"]
  },
  {
    name: "Capsicum",
    slug: "capsicum",
    scientificName: "Capsicum annuum (sweet type)",
    category: "Vegetables",
    origin: "Mexico / Central America",
    description: "Capsicum (Bell Pepper) is a sweet, crunchy pepper available in red, yellow, and green. Low calorie and extremely high in Vitamin C.",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?q=80&w=800",
    growingConditions: { temperature: "20C - 28C", rainfall: "60 - 80 cm", soilType: "Fertile, well-drained sandy loam", sunlight: "Full sun, warm days" },
    seasonalInfo: { sowingSeason: "June - July / November - December", harvestingSeason: "75-90 days after transplanting", climateType: "Warm Subtropical" },
    nutrition: { carbohydrates: 6, protein: 1, fat: 0.3, fiber: 2.1, calories: 31, vitamins: ["Vitamin C (very high)", "Vitamin A", "Vitamin B6", "Vitamin K"], minerals: ["Potassium", "Folate", "Manganese"] },
    pestsAndDiseases: [{ name: "Anthracnose", symptoms: "Circular sunken lesions on ripe fruits", prevention: "Seed treatment, copper fungicide spray" }],
    funFacts: ["Red capsicums have 3 more Vitamin C than oranges.", "Green capsicums are just unripe red capsicums.", "Capsicums are technically a fruit botanically."],
    farmToTable: ["Nursery sowing and transplanting at 5-leaf stage", "Staking plants in poly-houses", "Harvesting green or waiting for full colour development", "Grading by colour and size", "Selling fresh or dehydrating into powder"]
  },

  //  NEW PULSES 
  {
    name: "Lentil",
    slug: "lentil",
    scientificName: "Lens culinaris",
    category: "Pulses",
    origin: "Near East / Mesopotamia",
    description: "Lentils are small, lens-shaped legume seeds that cook quickly without soaking. One of the oldest cultivated crops and a primary protein source.",
    image: "https://images.unsplash.com/photo-1614201480537-6bf199e22e53?q=80&w=800",
    growingConditions: { temperature: "18C - 25C", rainfall: "35 - 45 cm", soilType: "Sandy loam to loam, well drained", sunlight: "Full sun, tolerates semi-arid conditions" },
    seasonalInfo: { sowingSeason: "October - November (Rabi)", harvestingSeason: "March - April", climateType: "Cool Dry Continental" },
    nutrition: { carbohydrates: 63, protein: 25.8, fat: 1.1, fiber: 10.7, calories: 353, vitamins: ["Folate (very high)", "Thiamin", "Vitamin B6"], minerals: ["Iron", "Zinc", "Phosphorus", "Manganese"] },
    pestsAndDiseases: [{ name: "Stemphylium Blight", symptoms: "Water-soaked lesions on stems and pods", prevention: "Seed treatment with thiram, avoid dense planting" }],
    funFacts: ["Lentils have been eaten for 9,500 years in the Middle East.", "They cook in 15-20 minutes without soaking.", "They add nitrogen back to soil, improving fertility."],
    farmToTable: ["Drilling seeds in rows in cool season", "Minimal irrigation required", "Harvesting by pulling entire plant when pods dry", "Threshing and cleaning seeds", "Packaging as whole lentils or splitting into dals"]
  },
  {
    name: "Black Gram",
    slug: "black-gram",
    scientificName: "Vigna mungo",
    category: "Pulses",
    origin: "India",
    description: "Black gram (Urad dal) is a small black-skinned pulse that is a cornerstone of Indian cuisine, used to make dal makhani and idli batter.",
    image: "https://images.unsplash.com/photo-1585996388964-0a3fe627cf9d?q=80&w=800",
    growingConditions: { temperature: "25C - 35C", rainfall: "60 - 75 cm", soilType: "Sandy to clay loam, well drained", sunlight: "Full sun, warm climate" },
    seasonalInfo: { sowingSeason: "June - July (Kharif) / November (Rabi)", harvestingSeason: "September - October / February", climateType: "Hot Tropical" },
    nutrition: { carbohydrates: 58.9, protein: 25.1, fat: 1.6, fiber: 18.3, calories: 341, vitamins: ["Folate", "Thiamin", "Vitamin B6"], minerals: ["Iron (very high)", "Potassium", "Calcium", "Magnesium"] },
    pestsAndDiseases: [{ name: "Yellow Mosaic Virus", symptoms: "Yellow mosaic patches on leaves, poor pod set", prevention: "Whitefly control, resistant varieties" }],
    funFacts: ["Black gram is used to make a natural binding agent for idli and dosa.", "It is one of the richest plant sources of iron.", "It forms the base of the famous 'Dal Makhani'."],
    farmToTable: ["Direct sowing or transplanting", "Minimal irrigation once established", "Harvesting pods in multiple pickings", "Sun drying and threshing", "Splitting and polishing into white urad dal"]
  },
  {
    name: "Kidney Bean",
    slug: "kidney-bean",
    scientificName: "Phaseolus vulgaris",
    category: "Pulses",
    origin: "Peru",
    description: "Kidney beans are large, dark red beans named for their kidney shape. A major protein-rich ingredient in rajma, chilli, and soups worldwide.",
    image: "https://images.unsplash.com/photo-1580827637441-f005bc255f38?q=80&w=800",
    growingConditions: { temperature: "18C - 25C", rainfall: "60 - 100 cm", soilType: "Deep, fertile, well-drained clay loam", sunlight: "Full sun" },
    seasonalInfo: { sowingSeason: "February - March (Hills) / June - July (Plains)", harvestingSeason: "80-100 days after sowing", climateType: "Temperate / Subtropical" },
    nutrition: { carbohydrates: 60, protein: 24, fat: 1.5, fiber: 15, calories: 337, vitamins: ["Folate (high)", "Thiamin", "Vitamin B6", "Vitamin K"], minerals: ["Iron", "Phosphorus", "Potassium", "Manganese"] },
    pestsAndDiseases: [{ name: "Bean Rust", symptoms: "Brown pustules on leaf undersides", prevention: "Resistant varieties, sulphur fungicide" }],
    funFacts: ["Raw kidney beans contain a toxic lectin called phytohemagglutinin.", "Boiling for at least 10 minutes destroys this toxin.", "Rajma-chawal is one of India's most beloved comfort foods."],
    farmToTable: ["Sowing in well-prepared beds", "Providing supports for pole varieties", "Harvesting dry pods in bulk after 80-100 days", "Threshing, cleaning, and grading", "Packaging and selling as whole beans or flour"]
  },

  //  NEW CEREALS & GRAINS 
  {
    name: "Barley",
    slug: "barley",
    scientificName: "Hordeum vulgare",
    category: "Cereals & Grains",
    origin: "Middle East (Fertile Crescent)",
    description: "Barley is one of the world's oldest cultivated grains, used in food, animal feed, brewing beer, and malt whisky production.",
    image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=800",
    growingConditions: { temperature: "12C - 25C", rainfall: "45 - 70 cm (drought tolerant)", soilType: "Well-drained loam, tolerates alkalinity", sunlight: "Full sun" },
    seasonalInfo: { sowingSeason: "October - November (Rabi)", harvestingSeason: "March - April", climateType: "Cool Dry / Temperate Semi-arid" },
    nutrition: { carbohydrates: 73, protein: 12.5, fat: 2.3, fiber: 17.3, calories: 354, vitamins: ["Thiamin", "Niacin (B3)", "Vitamin B6"], minerals: ["Manganese", "Selenium", "Phosphorus", "Magnesium"] },
    pestsAndDiseases: [{ name: "Loose Smut", symptoms: "Dark powdery spore masses replace grain heads", prevention: "Hot water seed treatment, certified seed" }],
    funFacts: ["Barley was used as currency in ancient Mesopotamia.", "Beta-glucan in barley actively lowers bad cholesterol (LDL).", "Barley is the fourth most produced grain in the world."],
    farmToTable: ["Drilling seeds in cool soil", "Minimal water requirement compared to wheat", "Harvesting at golden stage", "Threshing and separating hulled/hulless grain", "Malting for beer brewing or milling into flour"]
  },
  {
    name: "Sorghum",
    slug: "sorghum",
    scientificName: "Sorghum bicolor",
    category: "Cereals & Grains",
    origin: "Northeast Africa (Ethiopia)",
    description: "Sorghum (Jowar) is a drought-tolerant staple grain of Africa and India, consumed as flatbread (roti), porridge, and animal feed.",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=800",
    growingConditions: { temperature: "25C - 35C", rainfall: "40 - 60 cm (very drought tolerant)", soilType: "Black cotton soil or clayey loam", sunlight: "Full sun, high heat tolerant" },
    seasonalInfo: { sowingSeason: "June - July (Kharif)", harvestingSeason: "October - November", climateType: "Tropical Semi-arid" },
    nutrition: { carbohydrates: 72, protein: 11, fat: 3.3, fiber: 6.7, calories: 339, vitamins: ["Thiamin", "Niacin", "Vitamin B6", "Riboflavin"], minerals: ["Iron", "Potassium", "Phosphorus", "Zinc"] },
    pestsAndDiseases: [{ name: "Shoot Fly", symptoms: "Dead heart symptom in young plants, maggot damage", prevention: "Early sowing, seed treatment with insecticide" }],
    funFacts: ["Sorghum is the 5th most produced cereal in the world.", "It is naturally gluten-free.", "India is the world's 2nd largest producer of sorghum."],
    farmToTable: ["Sowing after first monsoon rains", "Very low input crop needing minimal irrigation", "Harvesting heads and stacking", "Threshing by beating against hard surfaces", "Milling to produce jowar flour for roti"]
  },
  {
    name: "Pearl Millet",
    slug: "pearl-millet",
    scientificName: "Pennisetum glaucum",
    category: "Cereals & Grains",
    origin: "Sahel region of West Africa",
    description: "Pearl Millet (Bajra) is the most heat and drought tolerant of all grain crops, forming a staple in arid regions of Africa and India.",
    image: "https://images.unsplash.com/photo-1589927986089-35812388d1f4?q=80&w=800",
    growingConditions: { temperature: "25C - 40C", rainfall: "30 - 50 cm (extremely drought tolerant)", soilType: "Sandy soils with low fertility", sunlight: "Intense full sun" },
    seasonalInfo: { sowingSeason: "June - July", harvestingSeason: "September - October", climateType: "Hot Arid / Semi-arid" },
    nutrition: { carbohydrates: 67, protein: 11, fat: 5, fiber: 8.5, calories: 361, vitamins: ["Niacin", "Riboflavin", "Thiamin"], minerals: ["Iron (high)", "Zinc", "Calcium", "Magnesium"] },
    pestsAndDiseases: [{ name: "Downy Mildew", symptoms: "Downy growth on leaves, green ear disease", prevention: "Seed treatment with metalaxyl, resistant hybrids" }],
    funFacts: ["Pearl millet can grow in soils too poor for any other cereal.", "Bajra roti is a winter staple in Rajasthan.", "It has the highest iron content of any cereal grain."],
    farmToTable: ["Broadcast sowing after first rains", "Thinning to 20cm spacing after germination", "Harvesting earheads at 80% maturity", "Threshing by foot or machine", "Milling into bajra flour for thick rotis"]
  },

  //  NEW SPICES 
  {
    name: "Ginger",
    slug: "ginger",
    scientificName: "Zingiber officinale",
    category: "Spices",
    origin: "Maritime Southeast Asia",
    description: "Ginger is a pungent underground rhizome widely used in cooking, beverages, and traditional medicine for its anti-nausea and anti-inflammatory properties.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Pomegranate_fruit_-_whole_and_piece_with_arils.jpg",
    growingConditions: { temperature: "20C - 30C", rainfall: "150 - 300 cm (high moisture needed)", soilType: "Rich loamy soil with organic matter", sunlight: "Partial shade to diffused sunlight" },
    seasonalInfo: { sowingSeason: "April - May (Pre-monsoon)", harvestingSeason: "December - January (after 8-9 months)", climateType: "Humid Tropical" },
    nutrition: { carbohydrates: 18, protein: 1.8, fat: 0.8, fiber: 2, calories: 80, vitamins: ["Vitamin C", "Vitamin B6", "Niacin"], minerals: ["Potassium", "Magnesium", "Phosphorus", "Iron"] },
    pestsAndDiseases: [{ name: "Soft Rot (Pythium)", symptoms: "Water-soaked lesions at base, foul smell, collapse", prevention: "Well-drained beds, treat seed rhizomes with copper" }],
    funFacts: ["Ginger has been used in Chinese medicine for over 2,500 years.", "Ginger beer was popular in England before commercial fizzy drinks existed.", "Gingerol  the main bioactive compound  is a relative of capsaicin."],
    farmToTable: ["Planting seed rhizomes with 2-3 buds in ridges", "Heavy organic mulching with leaves", "Irrigation every 10 days in dry weather", "Harvesting green ginger or waiting for full dry rhizomes", "Washing, peeling, and drying for dry ginger or selling fresh"]
  },
  {
    name: "Cardamom",
    slug: "cardamom",
    scientificName: "Elettaria cardamomum",
    category: "Spices",
    origin: "Western Ghats, India",
    description: "Cardamom is the Queen of Spices  an aromatic seed pod with a complex sweet-spicy flavour used in desserts, chai, and perfumes.",
    image: "https://images.unsplash.com/photo-1506802913710-b2037bab32d3?q=80&w=800",
    growingConditions: { temperature: "18C - 35C", rainfall: "150 - 400 cm", soilType: "Rich, humus-laden laterite forest loam", sunlight: "Partial shade under forest canopy (40-50%)" },
    seasonalInfo: { sowingSeason: "May - June (Seedlings or Suckers)", harvestingSeason: "September - December (Year-round picking)", climateType: "Humid Tropical Forest" },
    nutrition: { carbohydrates: 68, protein: 10.8, fat: 6.7, fiber: 28, calories: 311, vitamins: ["Vitamin C", "Riboflavin", "Niacin"], minerals: ["Manganese (very high)", "Iron", "Zinc", "Calcium"] },
    pestsAndDiseases: [{ name: "Katte Disease (Viral)", symptoms: "Mosaic yellow streaks on leaves, katte = stone in Kannada", prevention: "Rogue out infected plants, control thrips vectors" }],
    funFacts: ["Cardamom is the third most expensive spice after saffron and vanilla.", "Guatemala is now the world's largest cardamom producer.", "Ancient Romans chewed cardamom pods as breath fresheners."],
    farmToTable: ["Planting suckers or nursery seedlings in shade", "Hand weeding and banana-leaf mulching", "Individual capsule picking before they split open", "Sun or machine drying to maintain green colour", "Grading by size and selling whole pods or ground powder"]
  },
  {
    name: "Coriander",
    slug: "coriander",
    scientificName: "Coriandrum sativum",
    category: "Spices",
    origin: "Western Asia / Southern Europe",
    description: "Coriander is a dual-purpose aromatic herb and spice  the leaves are used fresh as a garnish and the seeds are ground into a spice powder.",
    image: "https://images.unsplash.com/photo-1615485291234-9d694218aeb3?q=80&w=800",
    growingConditions: { temperature: "20C - 30C", rainfall: "30 - 40 cm", soilType: "Sandy loam, well drained", sunlight: "Full sun to partial shade" },
    seasonalInfo: { sowingSeason: "October - November (Rabi)", harvestingSeason: "Seeds: February - March / Leaves: 30 days", climateType: "Cool Dry / Temperate" },
    nutrition: { carbohydrates: 55, protein: 12.4, fat: 17.8, fiber: 41.9, calories: 298, vitamins: ["Vitamin C", "Vitamin K", "Vitamin A"], minerals: ["Manganese", "Iron", "Calcium", "Magnesium"] },
    pestsAndDiseases: [{ name: "Wilt (Fusarium)", symptoms: "Yellowing and sudden collapse of plants", prevention: "Crop rotation, seed treatment, good drainage" }],
    funFacts: ["Coriander seeds and leaves taste completely different from each other.", "It is one of the first spices used by humans  found in 7,000-year-old sites.", "Scientists found a genetic variant that makes coriander leaves taste like soap to some people."],
    farmToTable: ["Direct seed sowing in rows", "Thinning plants to avoid overcrowding", "Cutting leaves when 15cm tall for fresh use", "Letting remaining plants flower and set seeds", "Harvesting dried seed heads, threshing, and grinding"]
  },

  {
    name: "Cinnamon",
    slug: "cinnamon",
    scientificName: "Cinnamomum verum",
    category: "Spices",
    origin: "Sri Lanka / Southern India",
    description: "Cinnamon is an aromatic bark spice known for its warm sweet flavour, used in curries, desserts, beverages, and traditional medicine.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ground%20Cinnamon%20Powder%20and%20a%20Cinnamon%20Stick.jpg",
    growingConditions: { temperature: "20 C - 30 C", rainfall: "125 - 250 cm", soilType: "Well-drained sandy loam rich in organic matter", sunlight: "Partial shade to full sun" },
    seasonalInfo: { sowingSeason: "June - July (monsoon planting)", harvestingSeason: "After 2-3 years, usually after rains", climateType: "Warm humid tropical" },
    nutrition: { carbohydrates: 81, protein: 4, fat: 1.2, fiber: 53, calories: 247, vitamins: ["Vitamin K", "Vitamin E", "Vitamin B6"], minerals: ["Manganese", "Calcium", "Iron", "Potassium"] },
    pestsAndDiseases: [{ name: "Leaf Spot", symptoms: "Brown spots and premature leaf fall", prevention: "Prune for airflow, avoid waterlogging, use clean planting material" }],
    funFacts: ["Cinnamon is harvested from the inner bark of the tree.", "True cinnamon is often called Ceylon cinnamon.", "The curled cinnamon stick is called a quill."],
    farmToTable: ["Planting rooted cuttings", "Coppicing stems after establishment", "Peeling inner bark by hand", "Rolling bark into quills", "Drying and grading sticks or grinding into powder"]
  },
  {
    name: "Clove",
    slug: "clove",
    scientificName: "Syzygium aromaticum",
    category: "Spices",
    origin: "Maluku Islands, Indonesia",
    description: "Clove is a highly aromatic dried flower bud used in spice blends, teas, pickles, and traditional remedies for its strong warm flavour.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Dried_cloves.jpg",
    growingConditions: { temperature: "20 C - 30 C", rainfall: "150 - 250 cm", soilType: "Deep fertile loam with good drainage", sunlight: "Partial shade when young, full sun when mature" },
    seasonalInfo: { sowingSeason: "June - August", harvestingSeason: "December - February", climateType: "Humid tropical coastal" },
    nutrition: { carbohydrates: 65, protein: 6, fat: 13, fiber: 34, calories: 274, vitamins: ["Vitamin K", "Vitamin C", "Vitamin E"], minerals: ["Manganese", "Calcium", "Magnesium", "Iron"] },
    pestsAndDiseases: [{ name: "Stem Borer", symptoms: "Holes in stems and branch dieback", prevention: "Remove infected branches, maintain orchard hygiene" }],
    funFacts: ["Cloves are unopened flower buds picked before blooming.", "Clove oil contains eugenol, which gives the spice its strong aroma.", "The word clove comes from a word meaning nail because of its shape."],
    farmToTable: ["Raising seedlings in nursery beds", "Transplanting into humid orchards", "Picking unopened flower buds", "Sun drying until dark brown", "Sorting and packing whole cloves"]
  },
  //  NEW DRY FRUITS & NUTS 
  {
    name: "Walnut",
    slug: "walnut",
    scientificName: "Juglans regia",
    category: "Dry Fruits & Nuts",
    origin: "Central Asia / Persia",
    description: "Walnut is a brain-shaped nut enclosed in a hard shell, prized for its omega-3 fatty acids, antioxidants, and rich buttery flavour.",
    image: "https://images.unsplash.com/photo-1563412886294-12b20c9c29ac?q=80&w=800",
    growingConditions: { temperature: "10C - 25C (Requires 1200 chilling hours)", rainfall: "70 - 100 cm", soilType: "Deep, well-drained fertile loam", sunlight: "Full sun, mountain slopes" },
    seasonalInfo: { sowingSeason: "February - March (Grafted plants)", harvestingSeason: "September - October", climateType: "Temperate Montane" },
    nutrition: { carbohydrates: 14, protein: 15, fat: 65, fiber: 6.7, calories: 654, vitamins: ["Vitamin B6", "Folate", "Vitamin E"], minerals: ["Manganese (very high)", "Copper", "Phosphorus", "Magnesium"] },
    pestsAndDiseases: [{ name: "Walnut Blight (Bacteria)", symptoms: "Dark lesions on leaves, nuts, and young shoots", prevention: "Copper spray, prune diseased tissue" }],
    funFacts: ["Walnuts are one of the richest plant sources of omega-3 fatty acids.", "A walnut kernel resembles a human brain  it also supports brain health.", "The oldest known walnut tree is over 200 years old in Kashmir."],
    farmToTable: ["Planting grafted trees in large pits", "Training central leader structure", "Allowing natural hull split to indicate harvest time", "Collecting fallen nuts and removing green hull", "Drying in shade and cracking shells for kernels"]
  },
  {
    name: "Pistachio",
    slug: "pistachio",
    scientificName: "Pistacia vera",
    category: "Dry Fruits & Nuts",
    origin: "Central Asia / Middle East",
    description: "Pistachio is a desert-hardy nut tree producing clusters of beige-shelled nuts with a green-purple kernel. One of the world's oldest flowering nut trees.",
    image: "https://images.unsplash.com/photo-1590083948608-525d84b4f8f5?q=80&w=800",
    growingConditions: { temperature: "18C - 38C (Requires cold winters for dormancy)", rainfall: "25 - 50 cm (very drought tolerant)", soilType: "Sandy or gravelly well-drained alkaline soil", sunlight: "Intense dry heat, full sun" },
    seasonalInfo: { sowingSeason: "March - April (Grafted saplings)", harvestingSeason: "August - September", climateType: "Arid Continental (Hot-dry summers, cold winters)" },
    nutrition: { carbohydrates: 28, protein: 20, fat: 45, fiber: 10.3, calories: 562, vitamins: ["Vitamin B6 (very high)", "Thiamin", "Vitamin E"], minerals: ["Copper", "Manganese", "Phosphorus", "Potassium"] },
    pestsAndDiseases: [{ name: "Aflatoxin (Aspergillus)", symptoms: "Mold contamination inside split nuts", prevention: "Harvest promptly, rapid drying, moisture control" }],
    funFacts: ["Pistachios are one of two nuts mentioned in the Bible.", "They can take 7-10 years before producing a first crop.", "Iran and USA produce 80% of the world's pistachios."],
    farmToTable: ["Planting female trees with male pollinators", "Flood or drip irrigation in hot summers", "Shaking branches when hulls slip off", "Machine harvesting large orchards", "Hull removal, washing, roasting, and salting for retail"]
  },
  {
    name: "Raisin",
    slug: "raisin",
    scientificName: "Vitis vinifera (dried)",
    category: "Dry Fruits & Nuts",
    origin: "Persia (Iran) / Afghanistan",
    description: "Raisins are dried grapes  sweet, chewy, and energy-dense. Made by sun-drying or mechanical dehydration of specific grape varieties.",
    image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?q=80&w=800",
    growingConditions: { temperature: "30C - 40C dry heat for drying", rainfall: "25 - 40 cm", soilType: "Sandy loam, well drained", sunlight: "Intense dry sun essential for natural drying" },
    seasonalInfo: { sowingSeason: "January - February (Vine cuttings)", harvestingSeason: "Grapes: July - August / Raisins: 4-6 weeks drying", climateType: "Hot Arid / Semi-arid" },
    nutrition: { carbohydrates: 79, protein: 3.1, fat: 0.5, fiber: 3.7, calories: 299, vitamins: ["Vitamin B6", "Thiamin", "Riboflavin"], minerals: ["Potassium (high)", "Iron", "Copper", "Manganese"] },
    pestsAndDiseases: [{ name: "Powdery Mildew on Vines", symptoms: "White powder on grape clusters during drying", prevention: "Sulphur dust, good air circulation" }],
    funFacts: ["About 4 kg of fresh grapes make 1 kg of raisins.", "Golden raisins are made from Sultana grapes treated with sulphur dioxide.", "Raisins were used as currency in ancient Persia."],
    farmToTable: ["Growing Thompson Seedless or Muscat grapes", "Harvesting fully ripe bunches", "Spreading on drying trays in rows under hot sun", "Turning every 3 days for even drying", "Grading, washing, and packaging in sealed pouches"]
  },

  //  NEW HERBS 
  {
    name: "Tulsi",
    slug: "tulsi",
    scientificName: "Ocimum tenuiflorum",
    category: "Herbs",
    origin: "Indian Subcontinent",
    description: "Tulsi (Holy Basil) is India's most sacred medicinal herb, revered in Hinduism and Ayurveda for its antibacterial, adaptogenic, and immune-boosting properties.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800",
    growingConditions: { temperature: "20C - 35C", rainfall: "100 - 150 cm", soilType: "Fertile, well-drained sandy loam", sunlight: "Full sun" },
    seasonalInfo: { sowingSeason: "March - April / June - July", harvestingSeason: "60-80 days after sowing (continuous)", climateType: "Tropical / Subtropical" },
    nutrition: { carbohydrates: 2.7, protein: 3.2, fat: 0.6, fiber: 1.6, calories: 22, vitamins: ["Vitamin K (very high)", "Vitamin A", "Vitamin C"], minerals: ["Calcium", "Iron", "Potassium", "Magnesium"] },
    pestsAndDiseases: [{ name: "Leaf Blight", symptoms: "Brown water-soaked patches on leaves", prevention: "Adequate spacing, avoid waterlogging" }],
    funFacts: ["Tulsi is planted in most Hindu households as a daily ritual plant.", "It contains eugenol  same as cloves  which kills bacteria.", "Drinking tulsi tea daily is considered a natural immunity booster."],
    farmToTable: ["Sowing seeds or transplanting cuttings", "Pinching growing tips to encourage bushy growth", "Harvesting leaves before flowering for maximum oil", "Sun drying or shade drying for medicinal use", "Extracting essential oil for pharmaceutical products"]
  },
  {
    name: "Fenugreek",
    slug: "fenugreek",
    scientificName: "Trigonella foenum-graecum",
    category: "Herbs",
    origin: "Mediterranean / Middle East",
    description: "Fenugreek (Methi) is a dual-purpose annual herb  the aromatic leaves are used as a vegetable and the bitter seeds are a key spice in Indian cooking.",
    image: "https://images.unsplash.com/photo-1599789197514-47270cd526b4?q=80&w=800",
    growingConditions: { temperature: "10C - 25C", rainfall: "30 - 40 cm", soilType: "Well-drained sandy loam with neutral pH", sunlight: "Full sun" },
    seasonalInfo: { sowingSeason: "October - November", harvestingSeason: "Leaves: 3 weeks / Seeds: 4 months", climateType: "Cool Dry Winter" },
    nutrition: { carbohydrates: 58, protein: 23, fat: 6.4, fiber: 24.6, calories: 323, vitamins: ["Vitamin B6", "Folate", "Vitamin C", "Thiamin"], minerals: ["Iron (very high)", "Manganese", "Magnesium", "Copper"] },
    pestsAndDiseases: [{ name: "Powdery Mildew", symptoms: "White powdery coating on leaves", prevention: "Wettable sulphur spray, proper spacing" }],
    funFacts: ["Fenugreek seeds are used as natural hair thickeners in Ayurveda.", "Ancient Egyptians used fenugreek in mummification.", "It lowers blood sugar in diabetics by slowing starch absorption."],
    farmToTable: ["Direct sowing in well-prepared beds", "Harvesting fresh leaves at 20 cm height", "Allowing remaining plants to bolt and form seed pods", "Drying and threshing seed pods", "Processing leaves as dried kasuri methi or seeds as whole/ground spice"]
  },
  {
    name: "Lemongrass",
    slug: "lemongrass",
    scientificName: "Cymbopogon citratus",
    category: "Herbs",
    origin: "Tropical Asia / India",
    description: "Lemongrass is a tall, aromatic tropical grass with a fresh lemony fragrance, widely used in cooking, herbal teas, and essential oil extraction.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Pomegranate_fruit_-_whole_and_piece_with_arils.jpg",
    growingConditions: { temperature: "25C - 35C", rainfall: "150 - 250 cm (or irrigated)", soilType: "Well-drained sandy loam or red laterite", sunlight: "Full sun, tolerates poor soils" },
    seasonalInfo: { sowingSeason: "April - June (Slips/divisions)", harvestingSeason: "Every 3-4 months after first harvest", climateType: "Hot Humid Tropical" },
    nutrition: { carbohydrates: 25, protein: 1.8, fat: 0.5, fiber: 0, calories: 99, vitamins: ["Vitamin A", "Vitamin C", "Folate"], minerals: ["Potassium", "Calcium", "Iron", "Manganese"] },
    pestsAndDiseases: [{ name: "Stem Rot (Sclerotium)", symptoms: "White mycelium growth at base, plant collapse", prevention: "Avoid waterlogging, soil solarization" }],
    funFacts: ["India is the world's largest producer of lemongrass oil.", "Citral in lemongrass is also used as a natural insect repellent.", "Lemongrass stalks are used in Thai and Vietnamese cuisine as a core flavour base."],
    farmToTable: ["Dividing clumps and planting in rows", "Cutting back to 15 cm after each harvest", "Harvesting the entire stalk base", "Steam distillation for essential oil extraction", "Bundling fresh stalks for culinary sale or drying for herbal tea"]
  },

  //  NEW PLANTATION CROPS 
  {
    name: "Sugarcane",
    slug: "sugarcane",
    scientificName: "Saccharum officinarum",
    category: "Plantation Crops",
    origin: "New Guinea / India",
    description: "Sugarcane is a tall tropical grass that stores sucrose in its thick stalks. It is the world's largest crop by production tonnage, producing sugar, jaggery, rum, and bioethanol.",
    image: "https://images.unsplash.com/photo-1596591868231-05e808fd131d?q=80&w=800",
    growingConditions: { temperature: "25C - 38C", rainfall: "150 - 250 cm", soilType: "Deep, fertile, well-drained loamy clay", sunlight: "Full intense sun for 12-14 hours" },
    seasonalInfo: { sowingSeason: "February - March / October - November", harvestingSeason: "10-14 months after planting", climateType: "Hot Humid Tropical / Subtropical" },
    nutrition: { carbohydrates: 73, protein: 0.3, fat: 0.2, fiber: 0, calories: 269, vitamins: ["Vitamin B6", "Riboflavin"], minerals: ["Calcium", "Iron", "Potassium", "Phosphorus"] },
    pestsAndDiseases: [{ name: "Red Rot Disease", symptoms: "Red coloration inside stalk with white patches", prevention: "Hot water treatment of setts, resistant varieties" }],
    funFacts: ["Sugarcane produces 80% of the world's sugar.", "Brazil generates 45% of its car fuel from sugarcane ethanol.", "Chewing a fresh piece of sugarcane is a common street snack across Asia."],
    farmToTable: ["Planting stem cuttings (setts) in furrows", "Earthing up and irrigation through drip/furrow", "Burning dry leaves before harvest (controversial)", "Machine or manual cutting close to ground", "Crushing in mills for juice extraction and sugar crystallisation"]
  },
  {
    name: "Rubber",
    slug: "rubber",
    scientificName: "Hevea brasiliensis",
    category: "Plantation Crops",
    origin: "Amazon Basin, Brazil",
    description: "Rubber tree is a tropical plantation crop tapped for its milky latex sap, which is processed into natural rubber used in tyres, gloves, and industrial products.",
    image: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?q=80&w=800",
    growingConditions: { temperature: "25C - 34C", rainfall: "200 - 300 cm (no dry season)", soilType: "Deep, well-drained alluvial or laterite loam", sunlight: "Filtered sunlight under canopy, high humidity" },
    seasonalInfo: { sowingSeason: "June - July (Budded stumps)", harvestingSeason: "Tapping begins 5-7 years after planting", climateType: "Equatorial Rainforest" },
    nutrition: { carbohydrates: 0, protein: 0, fat: 0, fiber: 0, calories: 0, vitamins: [], minerals: [] },
    pestsAndDiseases: [{ name: "Phytophthora Leaf Fall", symptoms: "Rapid defoliation during humid periods", prevention: "Copper fungicide spray during rain, resistant clones" }],
    funFacts: ["One rubber tree produces about 19 litres of latex per year.", "Natural rubber is still preferred for surgical gloves and aircraft tyres.", "A tapping cut must heal for 3 days before the next tapping."],
    farmToTable: ["Planting budded stumps in rows at 6m spacing", "Tapping V-shaped cut on bark every 2 days", "Collecting latex in cups attached to trees", "Coagulating with formic acid", "Rolling into sheets and smoke-drying for international export"]
  },
  {
    name: "Cocoa",
    slug: "cocoa",
    scientificName: "Theobroma cacao",
    category: "Plantation Crops",
    origin: "Mesoamerica (Mexico / Central America)",
    description: "Cocoa is the source of chocolate  large pods grow directly from the trunk of the cacao tree and contain sweet pulp surrounding bitter seeds (beans).",
    image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?q=80&w=800",
    growingConditions: { temperature: "21C - 32C", rainfall: "150 - 200 cm", soilType: "Deep, fertile clay loam with good drainage", sunlight: "Partial shade under taller trees" },
    seasonalInfo: { sowingSeason: "June - July (Seeds or grafted plants)", harvestingSeason: "Twice a year  May-July and Nov-Jan", climateType: "Equatorial Humid Tropical" },
    nutrition: { carbohydrates: 57.9, protein: 19.6, fat: 13.7, fiber: 33.2, calories: 228, vitamins: ["Vitamin B1", "Vitamin B2", "Vitamin B3"], minerals: ["Manganese", "Copper", "Iron", "Magnesium"] },
    pestsAndDiseases: [{ name: "Black Pod Disease", symptoms: "Dark brown-black rotting pods with white mycelium", prevention: "Copper fungicide, remove infected pods" }],
    funFacts: ["The word 'cacao' comes from the Olmec language (3,000 years ago).", "It takes 400 beans to make 450g of chocolate.", "Cocoa is called the 'food of the gods'  Theobroma literally means that."],
    farmToTable: ["Planting in shade of coconut or banana trees", "Hand pollination of delicate flowers may improve yield", "Harvesting pods by machete when colour changes", "Fermenting seeds in banana-leaf covered piles for 5-7 days", "Sun-drying and shipping to chocolate factories"]
  }
];

export function generateTimeline(foodName: string, category: string, slug: string): any[] {
  // 10 stages: Seed Selection, Germination, Seedling Development, Root Development, Vegetative Growth, Flowering, Pollination, Fruit/Grain Formation, Ripening, Harvesting
  const durationMap: Record<string, string[]> = {
    "Cereals & Grains": ["1 day", "3-7 days", "1-2 weeks", "2 weeks", "4-6 weeks", "2 weeks", "3-5 days", "3-4 weeks", "2-3 weeks", "1 week"],
    "Fruits": ["2 days", "2-3 weeks", "4-8 weeks", "8 weeks", "2-3 years", "4 weeks", "1 week", "8-12 weeks", "4-6 weeks", "1-2 weeks"],
    "Vegetables": ["1 day", "4-8 days", "2-3 weeks", "2 weeks", "3-4 weeks", "2 weeks", "5 days", "3-4 weeks", "2 weeks", "1 week"],
    "Pulses": ["1 day", "3-5 days", "1-2 weeks", "2 weeks", "3-4 weeks", "2 weeks", "5-7 days", "3 weeks", "2 weeks", "1 week"],
    "Spices": ["2 days", "10-14 days", "3-4 weeks", "3 weeks", "12-16 weeks", "3 weeks", "1 week", "6-8 weeks", "3-4 weeks", "1 week"],
    "Dry Fruits & Nuts": ["3 days", "3-4 weeks", "8-12 weeks", "12 weeks", "3-4 years", "4 weeks", "1 week", "12-16 weeks", "6-8 weeks", "2 weeks"],
    "Plantation Crops": ["3 days", "4-6 weeks", "12-16 weeks", "16 weeks", "3-5 years", "6 weeks", "1 week", "16-24 weeks", "8-12 weeks", "2 weeks"],
    "default": ["1 day", "7 days", "2 weeks", "2 weeks", "4 weeks", "2 weeks", "1 week", "4 weeks", "2 weeks", "1 week"]
  };

  const stages = [
    { stage: "Seed Selection", title: "Premium Seed Selection" },
    { stage: "Germination", title: "Sprouting and Germination" },
    { stage: "Seedling Development", title: "Early Seedling Care" },
    { stage: "Root Development", title: "Deep Root Establishment" },
    { stage: "Vegetative Growth", title: "Rapid Foliage and Stem Growth" },
    { stage: "Flowering", title: "Blossoming of Flowers" },
    { stage: "Pollination", title: "Fertilization and Pollination" },
    { stage: "Fruit/Grain Formation", title: "Development of Fruit/Grain" },
    { stage: "Ripening", title: "Color Change and Maturation" },
    { stage: "Harvesting", title: "Reaping and Gathering" }
  ];

  const durations = durationMap[category] || durationMap["default"];

  return stages.map((s, idx) => {
    let desc = "";
    let tip = "";

    switch (idx) {
      case 0:
        desc = `Selecting healthy, certified, high-yielding ${foodName} seeds or healthy grafts. Clean seeds ensure uniform germination and reduce early fungal disease risks.`;
        tip = `Perform a water float test: viable seeds sink, while hollow, damaged ones float.`;
        break;
      case 1:
        desc = `Sowing seeds in fertile beds. Moisture, temperature, and depth triggers enzyme activation, pushing the radicle (first root) through the seed coat.`;
        tip = `Keep the soil consistently damp but never waterlogged to prevent seed rot.`;
        break;
      case 2:
        desc = `The plumule emerges above ground and develops the first true leaves, initiating photosynthesis and solar energy capture.`;
        tip = `Protect delicate shoots from harsh direct noon heat and birds with light shade nets.`;
        break;
      case 3:
        desc = `The primary taproot branches into secondary fibrous networks, drilling deeper into the soil to secure structural stability and access deep nutrients.`;
        tip = `Apply phosphorus-rich natural bone meal or organic compost to support root cell division.`;
        break;
      case 4:
        desc = `The main stem elongates rapidly, branching out with lush green leaves to establish a robust canopy to maximize solar absorption.`;
        tip = `Provide nitrogen-rich organic sprays and regular weeding to avoid competition for food.`;
        break;
      case 5:
        desc = `Floral buds appear on the nodes, swelling and opening into delicate flowers containing the reproductive organs of the ${foodName} plant.`;
        tip = `Reduce nitrogen application and increase potassium to trigger robust bud formation.`;
        break;
      case 6:
        desc = `Wind, bees, butterflies, or hand-brushing transfers pollen from male anthers to female stigmas, fertilizing ovaries.`;
        tip = `Avoid spraying any chemicals/pesticides during this stage to protect pollinating bees.`;
        break;
      case 7:
        desc = `Ovaries swell, forming small green raw grains, pods, or berries. Cellular multiplication accumulates starch, sugars, or oils.`;
        tip = `Maintain stable soil moisture to prevent immature fruit drop or cracking.`;
        break;
      case 8:
        desc = `The green starch breaks down into natural sugars. Skin color changes (e.g., green to yellow/red) and aroma intensifies, showing full chemical maturity.`;
        tip = `Deter birds and pests using reflective ribbons or eco-friendly mesh bags.`;
        break;
      case 9:
        desc = `Reaping the crop at peak quality. Cutting stalks, digging roots, or picking fruits during cool morning hours.`;
        tip = `Dry grains to 12-14% moisture content to prevent storage mold, or store fresh fruits in ventilated boxes.`;
        break;
    }

    return {
      stage: s.stage,
      title: s.title,
      description: desc,
      duration: durations[idx],
      tips: tip
    };
  });
}

// Complete mock/fallback database content for quizzes
export interface QuizData {
  title: string;
  foodSlug: string;
  difficulty: 'easy' | 'medium' | 'hard';
  pointsAwarded: number;
  questions: {
    questionText: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
}

export const seedQuizzes: QuizData[] = [
  {
    title: "Rice Farming Essentials",
    foodSlug: "rice",
    difficulty: "easy",
    pointsAwarded: 50,
    questions: [
      {
        questionText: "What is the scientific name for cultivated Asian ricec",
        options: ["Triticum aestivum", "Oryza sativa", "Zea mays", "Solanum lycopersicum"],
        correctAnswer: 1,
        explanation: "Oryza sativa is the botanical name for Asian rice, while Oryza glaberrima refers to African rice."
      },
      {
        questionText: "Which soil type is best suited for rice cultivation because of its water retentionc",
        options: ["Sandy soil", "Silty sand", "Clayey loam", "Gravelly soil"],
        correctAnswer: 2,
        explanation: "Clayey loam soil has very fine particles that pack tightly and hold water efficiently, which is ideal for flooded rice paddies."
      },
      {
        questionText: "What is the sowing season for Kharif rice in Indiac",
        options: ["December - January", "June - July", "October - November", "March - April"],
        correctAnswer: 1,
        explanation: "June-July is the monsoon start (Kharif season), which provides the heavy rainfall required to sow rice seeds."
      }
    ]
  },
  {
    title: "Wheat Cultivation Mastery",
    foodSlug: "wheat",
    difficulty: "medium",
    pointsAwarded: 70,
    questions: [
      {
        questionText: "Wheat is primarily grown in which agricultural season in South Asiac",
        options: ["Kharif (Monsoon)", "Rabi (Winter)", "Zaid (Summer)", "Year-round"],
        correctAnswer: 1,
        explanation: "Wheat is a Rabi crop sown in winter (Oct-Nov) and harvested in spring (March-April) as it requires cool climates."
      },
      {
        questionText: "Which major disease displays orange-brown powdery spores on wheat stemsc",
        options: ["Blast", "Late Blight", "Rust", "Powdery Mildew"],
        correctAnswer: 2,
        explanation: "Rust (caused by Puccinia fungi) produces rust-colored powdery pustules on leaves and stems."
      },
      {
        questionText: "What percentage of air volume is typically found inside a fresh applec",
        options: ["5%", "25%", "50%", "85%"],
        correctAnswer: 1,
        explanation: "Apples contain 25% air, which makes them less dense than water and allows them to float."
      }
    ]
  },
  {
    title: "General Agriculture & Food Science",
    foodSlug: "general",
    difficulty: "easy",
    pointsAwarded: 50,
    questions: [
      {
        questionText: "What is the biological process called where legumes capture atmospheric nitrogenc",
        options: ["Photosynthesis", "Nitrogen Fixation", "Transpiration", "Fermentation"],
        correctAnswer: 1,
        explanation: "Nitrogen Fixation occurs in legume root nodules via Rhizobium bacteria, converting gaseous nitrogen into plant nutrients."
      },
      {
        questionText: "Which compound triggers hot heat receptors on the human tongue when eating chillic",
        options: ["Curcumin", "Piperine", "Capsaicin", "Lycopene"],
        correctAnswer: 2,
        explanation: "Capsaicin is the chemical compound in chillies that binds to sensory heat receptors, simulating a burning sensation."
      },
      {
        questionText: "Which plant is known as the 'Tree of Life' in tropical coastal communitiesc",
        options: ["Mango Tree", "Coconut Palm", "Banana Plant", "Tea Shrub"],
        correctAnswer: 1,
        explanation: "Coconut Palm is called the Tree of Life because every single part of itwater, meat, shell, fiber, leaves, and woodis useful."
      }
    ]
  }
];



