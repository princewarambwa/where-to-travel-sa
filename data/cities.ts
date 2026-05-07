import type { City } from "./types";

export const capeTown: City = {
  slug: "cape-town",
  name: "Cape Town",
  province: "Western Cape",
  tagline: "Where mountains meet the ocean",
  hero: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=2400&q=80&auto=format&fit=crop",
  heroAlt: "Table Mountain rising above Cape Town's harbour at golden hour",
  coordinates: { lat: -33.9249, lng: 18.4241, zoom: 11 },
  meta: {
    bestTime: "Nov – Mar",
    dailyBudget: "R800 – R2,000",
    airport: "CPT — Cape Town Intl",
    language: "English, Afrikaans, isiXhosa",
    currency: "ZAR · South African Rand",
  },
  intro:
    "A city you have to forgive a few times before it lets you in. The Atlantic is colder than you expect, the southeaster wind is louder, and Table Mountain disappears into cloud the day you finally booked the cable car. Then a Friday at sunset on Camps Bay catches you off guard, and you understand. Cape Town is the most cinematic city on the continent — built between an ocean and a mountain, layered with the weight of its history, and stubbornly, beautifully, full of people who will tell you exactly where to eat.",
  overview: {
    budget:
      "Cape Town on a budget is very doable. Stay in Sea Point or De Waterkant, eat at the Old Biscuit Mill Saturday market, and use MyCiti buses instead of Uber for most trips.",
    luxury:
      "Stay at the One&Only V&A Waterfront or Ellerman House in Bantry Bay. Budget R3,500–R8,000/night. Private transfers from CPT and a personal concierge are worth the investment.",
    business:
      "Cape Town CBD and Century City are the main business hubs. The CTICC is the primary convention centre, ten minutes from Waterfront hotels. Most international meetings happen in the morning.",
    family:
      "Very family-friendly. Boulders Beach penguins, Kirstenbosch gardens, and the Two Oceans Aquarium are excellent with under-12s. Camps Bay has lifeguarded beaches and a flat promenade for strollers.",
    adventure:
      "One of the world's top adventure cities — paraglide off Signal Hill, abseil Table Mountain, kitesurf at Blouberg, and shark cage dive at Gansbaai (2hrs south).",
  },
  safety: {
    daytime: 72,
    night: 44,
    tourist: 68,
    tips: {
      budget:
        "Stick to City Bowl, Green Point, Sea Point, and De Waterkant during the day. Avoid the CBD on foot after 7pm. Never leave valuables in a parked car — smash-and-grab is common.",
      luxury:
        "The V&A Waterfront, Camps Bay, and Constantia are the safest areas. Use private transfers at night rather than walking. Your hotel concierge can advise on current local conditions.",
      business:
        "The CBD is safe during business hours. Use hotel-arranged transfers for evening client dinners. Keep laptops and devices out of sight in vehicles at all times.",
      family:
        "The Waterfront, Camps Bay, and Kirstenbosch are very safe for families. Avoid the CBD at night with children. Beaches are patrolled and generally safe in summer (Nov–Mar).",
      adventure:
        "Most adventure operators are TGCSA licensed and safety-conscious. For hiking Table Mountain, go with a guide if unfamiliar with the trails. Don't hike alone.",
    },
  },
  transport: {
    budget:
      "MyCiti bus covers most tourist routes for R15–R30. The City Sightseeing hop-on hop-off bus (R250/day) is excellent value. Uber is cheap — R80–R150 for most city trips.",
    luxury:
      "Hire a private driver for the day (R1,500–R2,500) or use Uber Black. Car hire from CPT airport starts at R450/day — essential for the Garden Route or Winelands.",
    business:
      "Uber is reliable and professional in Cape Town. For client entertainment, use a chauffeur service. CBD metered parking is limited — budget R60–R120/day.",
    family:
      "Car hire is easiest with children — R450–R800/day from the airport. The City Sightseeing bus is fun for kids aged 5+ and covers all main family attractions.",
    adventure:
      "Most adventure operators offer pick-up from your accommodation. For self-drive exploring — Cape Point, Boulders Beach, Stellenbosch — hire a car for R450/day.",
  },
  food: {
    budget:
      "Old Biscuit Mill Saturday market (R20–R80/dish), Long Street casual restaurants, and Woolworths Food for self-catering. R150–R200/day on food is very achievable.",
    luxury:
      "La Colombe (Constantia, perennially in the world's 50 best), FYN (CBD, modern Japanese-Cape), Chefs Warehouse Beau Constantia. Budget R900–R2,200/person with wine pairing.",
    business:
      "Harbour House at the Waterfront for client lunches. The Bungalow in Clifton for evening entertainment. Most top restaurants have private dining — book 48hrs ahead.",
    family:
      "Giovanni's Deli in Green Point for picnic supplies. The Waterfront has many family restaurants. Olympia Café in Kalk Bay is a local favourite for weekend breakfasts with kids.",
    adventure:
      "Truth Coffee (CBD, world-rated dark-roast cathedral) before a big day. Boulders area has solid seafood shacks. Pack snacks and 2L of water for any Table Mountain hike.",
  },
  activities: {
    budget:
      "Table Mountain (free hike or R420 cable car), Boulders Beach penguins (R220), and the V&A Waterfront promenade (free). Cape Point is worth the drive — R353 entry.",
    luxury:
      "Private sunset cruise from the V&A (R1,800/person), helicopter flight over Cape Point (R3,500/person), private wine tour of Stellenbosch including lunch (R4,500/person).",
    business:
      "Stellenbosch wine tour with a client — most estates have boardroom facilities. Golf at Steenberg or Pearl Valley is ideal for client entertainment.",
    family:
      "Boulders Beach penguins, Two Oceans Aquarium (R260 adults, R140 kids), Cape Point, and Kirstenbosch (free for under-4s). All work as half-day family trips.",
    adventure:
      "Abseil Africa (R1,050), Cape Town Paragliding off Signal Hill (R1,600), shark cage diving at Gansbaai (R2,200 inc. transfer), kite surfing lessons at Big Bay (R800).",
  },
  stay: {
    budget:
      "Sea Point and Green Point guesthouses from R650/night. Long Street backpackers from R350/night. Airbnb in De Waterkant from R900/night — great value self-catering.",
    luxury:
      "One&Only V&A Waterfront (R9,000+/night), Ellerman House Bantry Bay (R15,000+, all-inclusive), The Silo Hotel (R8,500+/night — iconic grain silo conversion).",
    business:
      "The Westin Cape Town (R4,500/night, near CTICC), AC Hotel by Marriott (R3,200/night, CBD), or Protea Hotel Fire & Ice (R2,100/night, good business facilities).",
    family:
      "Camps Bay self-catering villas from R4,000/night for a whole house. The Bay Hotel in Camps Bay (R5,500/night) has a pool that backs onto the beach promenade.",
    adventure:
      "Mojo Hotel Sea Point (R1,800/night, surf-friendly social vibe). Kalk Bay guesthouses from R1,200/night — a perfect base for Peninsula adventures.",
  },
  neighbourhoods: [
    {
      name: "City Bowl",
      vibe: "Cobblestoned heart of the city — galleries, boutique hotels, the Company's Garden.",
      goodFor: ["First-timers", "Walking", "History"],
      avoid: "On foot after 9pm",
    },
    {
      name: "Sea Point",
      vibe: "Three-kilometre seaside promenade and the city's most reliable mid-range zone.",
      goodFor: ["Budget travellers", "Joggers", "Long stays"],
    },
    {
      name: "Camps Bay",
      vibe: "Twelve Apostles behind, white sand in front, cocktail bars in the middle.",
      goodFor: ["Beach", "Sunsets", "Honeymoons"],
    },
    {
      name: "V&A Waterfront",
      vibe: "Working harbour turned global retail-and-hotel district. Always safe, always busy.",
      goodFor: ["Luxury", "Families", "Cruise arrivals"],
    },
    {
      name: "Bo-Kaap",
      vibe: "Ochre, lime and cobalt houses on the slopes of Signal Hill — Cape Malay heritage.",
      goodFor: ["Photography", "Food tours", "Culture"],
    },
    {
      name: "Woodstock",
      vibe: "Industrial past, art-and-design present. Sundays at the Biscuit Mill are a Cape Town ritual.",
      goodFor: ["Design", "Brunch", "Markets"],
    },
    {
      name: "Constantia",
      vibe: "Wine valley fifteen minutes from town. Old oaks, slow lunches, the country's oldest estate.",
      goodFor: ["Wine", "Long lunches", "Quiet stays"],
    },
    {
      name: "Kalk Bay",
      vibe: "Working fishing harbour with antique shops, a great pub and the Atlantic at your feet.",
      goodFor: ["Day trips", "Slow weekends", "Bookshops"],
    },
  ],
  pois: [
    {
      id: "table-mountain",
      name: "Table Mountain",
      category: "landmark",
      lat: -33.9628,
      lng: 18.4098,
      blurb: "The 1,086m flat-topped icon. Cable car or hike Platteklip Gorge.",
      price: "R420 cable car · free to hike",
      duration: "3–5 hrs",
      insider: "Book the first cable car at 08:30 — clouds usually arrive after 11.",
      image: "https://images.unsplash.com/photo-1576487248805-cf45f6bcc67f?w=800&q=80",
    },
    {
      id: "boulders-beach",
      name: "Boulders Beach",
      category: "wildlife",
      lat: -34.1971,
      lng: 18.4515,
      blurb: "African penguins on a sheltered Simon's Town beach. Yes, really.",
      price: "R220",
      duration: "1.5 hrs",
      insider: "Use the Foxy Beach boardwalk — closer to the colony than the swim beach.",
      image: "https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=800&q=80",
    },
    {
      id: "kirstenbosch",
      name: "Kirstenbosch Botanical Gardens",
      category: "landmark",
      lat: -33.9881,
      lng: 18.4326,
      blurb: "528 hectares on the eastern slopes of Table Mountain. The canopy walk is free.",
      price: "R220",
      duration: "2–4 hrs",
      insider: "Sunday summer concerts (Nov–Apr) on the lawns — pack a picnic.",
      image: "https://images.unsplash.com/photo-1591343395082-e120087004b4?w=800&q=80",
    },
    {
      id: "cape-point",
      name: "Cape Point",
      category: "viewpoint",
      lat: -34.3568,
      lng: 18.4972,
      blurb: "Where the Atlantic meets a wilder, colder sea. The funicular saves your knees.",
      price: "R353",
      duration: "Half day",
      insider: "Combine with Boulders and Chapman's Peak Drive in one full-day loop.",
      image: "https://images.unsplash.com/photo-1605641532883-0c1ce796b2d8?w=800&q=80",
    },
    {
      id: "va-waterfront",
      name: "V&A Waterfront",
      category: "neighbourhood",
      lat: -33.9036,
      lng: 18.4196,
      blurb: "Working harbour, Two Oceans Aquarium, Zeitz MOCAA, and 80+ restaurants.",
      price: "Free entry",
      duration: "Half day",
      image: "https://images.unsplash.com/photo-1571048056-a1c8e1de75d3?w=800&q=80",
    },
    {
      id: "zeitz-mocaa",
      name: "Zeitz MOCAA",
      category: "art",
      lat: -33.908,
      lng: 18.4226,
      blurb: "Africa's largest contemporary art museum, in a Heatherwick-designed grain silo.",
      price: "R250",
      duration: "2 hrs",
      insider: "Free for African passport holders on Wednesdays 10:00–13:00.",
      image: "https://images.unsplash.com/photo-1541665643859-5099fb3a8204?w=800&q=80",
    },
    {
      id: "camps-bay",
      name: "Camps Bay Beach",
      category: "beach",
      lat: -33.9508,
      lng: 18.3776,
      blurb: "Atlantic-cold but the most photogenic stretch of sand in the city.",
      duration: "Sunset",
      insider: "Walk five minutes south to Bakoven for a quieter swim.",
      image: "https://images.unsplash.com/photo-1577516959528-0bf1cc1cdc04?w=800&q=80",
    },
    {
      id: "bo-kaap",
      name: "Bo-Kaap",
      category: "neighbourhood",
      lat: -33.9209,
      lng: 18.4148,
      blurb: "Ochre, lime, cobalt and pink houses on Signal Hill — Cape Malay heart of the city.",
      duration: "1.5 hrs",
      insider: "Take a cooking class with Faldela Tolker on Wale Street.",
      image: "https://images.unsplash.com/photo-1591057245350-1bba5c01e3ea?w=800&q=80",
    },
    {
      id: "old-biscuit-mill",
      name: "Old Biscuit Mill",
      category: "food",
      lat: -33.9259,
      lng: 18.4583,
      blurb: "Saturday market in Woodstock — design studios, slow food, live music.",
      duration: "2 hrs",
      insider: "Get there before 10:00 — by 11:30 it's elbow-to-elbow.",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    },
    {
      id: "stellenbosch",
      name: "Stellenbosch Winelands",
      category: "wine",
      lat: -33.9321,
      lng: 18.8602,
      blurb: "Cape Dutch architecture, 200 estates, and arguably the country's best chenin blanc.",
      duration: "Full day",
      insider: "Tokara, Delaire Graff, Spier and Boschendal in one day = doable, with a driver.",
      image: "https://images.unsplash.com/photo-1568569350062-ebfa3cb195df?w=800&q=80",
    },
    {
      id: "signal-hill",
      name: "Signal Hill",
      category: "viewpoint",
      lat: -33.9145,
      lng: 18.4032,
      blurb: "Sunset spot you can drive to — 12 minutes from town. Bring a blanket.",
      duration: "1 hr",
      insider: "The noon gun at the lower battery still fires every day except Sunday.",
      image: "https://images.unsplash.com/photo-1591287083773-9a0f1c7c3c5b?w=800&q=80",
    },
    {
      id: "lions-head",
      name: "Lion's Head",
      category: "viewpoint",
      lat: -33.9356,
      lng: 18.3886,
      blurb: "A spiral path to the city's most popular full-moon hike. Two hours up and back.",
      duration: "2 hrs",
      insider: "Full-moon nights are a Cape Town tradition — head torch and warm layer required.",
      image: "https://images.unsplash.com/photo-1601313920069-f81b1d2b7eaf?w=800&q=80",
    },
  ],
  articles: [
    {
      title: "Cape Town for Locals: What You Need, What to Pack, and What Nobody Warns You About",
      readTime: "9 min read",
      category: "Local guide",
      excerpt:
        "The wind has its own name. The sun is a liar. And no, you cannot just nip down to Camps Bay in a Speedo on a Tuesday.",
      image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=900&q=80",
    },
    {
      title: "What International Travellers Need to Visit Cape Town: The Complete 2026 Guide",
      readTime: "9 min read",
      category: "Visa & entry",
      excerpt:
        "Visas, vaccinations, the new electronic travel authorization, and what to do if your luggage goes to Joburg without you.",
      image: "https://images.unsplash.com/photo-1571048056-a1c8e1de75d3?w=900&q=80",
    },
    {
      title: "The Old Biscuit Mill Field Guide",
      readTime: "6 min read",
      category: "Food",
      excerpt: "Where to start, what to skip, and the queue to actually wait in.",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&q=80",
    },
  ],
  signatureExperience: {
    title: "A perfect Cape Town day, the local way",
    blurb:
      "Sunrise on Lion's Head. Coffee at Origin. The Bo-Kaap on foot. A long lunch at La Colombe. A swim at Bakoven before the wind comes up. Sunset at Sea Point. Dinner at FYN. You will sleep extremely well.",
    image:
      "https://images.unsplash.com/photo-1542640244-7e672d6cef4e?w=1800&q=80&auto=format&fit=crop",
  },
};

export const durban: City = {
  slug: "durban",
  name: "Durban",
  province: "KwaZulu-Natal",
  tagline: "Subtropical, surfed, and unmistakably itself",
  hero: "https://images.unsplash.com/photo-1560359614-870d1a7ea91d?w=2400&q=80&auto=format&fit=crop",
  heroAlt: "Durban's Golden Mile beachfront with the Moses Mabhida arch in the distance",
  coordinates: { lat: -29.8587, lng: 31.0218, zoom: 12 },
  meta: {
    bestTime: "Apr – Sep (mild, dry)",
    dailyBudget: "R600 – R1,500",
    airport: "DUR — King Shaka Intl",
    language: "English, isiZulu",
    currency: "ZAR · South African Rand",
  },
  intro:
    "Durban is South Africa's easiest city to fall for. The Indian Ocean is warm enough to swim in year-round, the bunny chow was born here, and there is a real cultural pulse — Zulu, Indian, colonial — that you cannot fake. Stand on the Golden Mile at 6am and watch the surfers paddle out, then go find the best curry of your life in Glenwood. That's Durban.",
  overview: {
    budget:
      "Stay on the Golden Mile or in Morningside. Catch the People Mover bus along the beachfront for R5. Bunny chow at Hollywood Bets in Springfield is R45 and life-changing.",
    luxury:
      "The Oyster Box in Umhlanga is the country's grand-dame hotel — high tea on the lawn, R8,500/night. Beverly Hills Hotel next door is the modern alternative.",
    business:
      "Umhlanga Ridge is the new business district — Gateway, Pearls, and most international hotels. Durban ICC remains the city's biggest convention venue, downtown.",
    family:
      "uShaka Marine World is a full day. Mini Town is unironically charming. Suncoast has a beach pool that doesn't depend on the tide. Stick to Umhlanga or the central beachfront.",
    adventure:
      "Surf at North Beach (mellow) or New Pier (heavier). Drakensberg is a 2.5-hour drive. Aliwal Shoal for shark dives is 50km south.",
  },
  safety: {
    daytime: 64,
    night: 38,
    tourist: 60,
    tips: {
      budget:
        "Beachfront promenade is patrolled and safe in daylight. Use Uber after dark. Don't walk inland from the Golden Mile after sunset.",
      luxury:
        "Umhlanga and Ballito are the safest zones — many luxury travellers skip the central beachfront entirely and stay north.",
      business:
        "Umhlanga Ridge is fine to walk between hotels and Gateway. CBD requires Uber after dark.",
      family:
        "Stick to Umhlanga, Suncoast, and the patrolled stretch of the Golden Mile. uShaka is gated and very safe.",
      adventure:
        "Surf spots are generally fine before 10am. Lock your car at any Durban beach — surfers' cars are a common smash-and-grab target.",
    },
  },
  transport: {
    budget:
      "The People Mover bus runs the beachfront for R5. Uber is everywhere — R50–R120 for most trips. Avoid late-night minibus taxis if unfamiliar with routes.",
    luxury:
      "Private transfer from King Shaka (KSIA) to Umhlanga is 25 minutes, R650. A driver for the day is R1,800.",
    business:
      "Uber Black is reliable. KSIA to Umhlanga is 25 minutes — closer than CBD. Most flights to Joburg are 1 hour.",
    family:
      "Car hire from KSIA — R400/day. The N2 to South Coast and Drakensberg is excellent. Avoid driving in the CBD; park at Gateway and use Uber.",
    adventure:
      "Self-drive is essential to reach Drakensberg, Aliwal Shoal, or the Wild Coast. 4x4 not required for the named tourist routes.",
  },
  food: {
    budget:
      "Bunny chow is the city's signature — Hollywood Bets, Capsicum, and Cane Cutters all do it well. R45–R80. Curry buffets in Glenwood from R120/person.",
    luxury:
      "9th Avenue Waterside (Wilson's Wharf), Daruma at the Oyster Box. Fine-dining curry tasting menus at Vintage India in Umhlanga (R750pp).",
    business:
      "The Chefs Table at Suncoast for client lunches. The Oyster Box for evenings — book a sea-facing table 48 hours ahead.",
    family:
      "Circus Circus on the beachfront has a play area. Mo-zam-bik on Florida Road for prawns and an open kitchen kids love.",
    adventure:
      "Surfari Cafe at New Pier opens at 5:30am. Pure Good in Glenwood for big post-hike breakfasts.",
  },
  activities: {
    budget:
      "Golden Mile cycle (rentals R80/hr), uShaka beach (free), Botanic Gardens (free, oldest in SA), Victoria Street Market (free entry).",
    luxury:
      "Helicopter to Drakensberg (R7,500/person), private game day at Tala Game Reserve (R3,800/person), high tea at the Oyster Box (R495).",
    business:
      "Mount Edgecombe Country Club for golf, 15 minutes from Umhlanga. Durban ICC is the country's largest, well-rated venue.",
    family:
      "uShaka Marine World (R220 adult / R175 child), Mitchell Park Zoo (R20), Mini Town on the beachfront (R45). All half-day.",
    adventure:
      "Surf lessons at North Beach (R450), Aliwal Shoal shark dive (R2,800 inc. transfers), tandem skydive over Eston (R3,200), Drakensberg day-hike (R2,400 with guide).",
  },
  stay: {
    budget:
      "Tekweni Backpackers in Morningside (R280 dorm). Suncoast Hotel (R1,200/night, beachfront). Airbnb in Glenwood from R700.",
    luxury:
      "The Oyster Box (R8,500+, all-inclusive option), Beverly Hills (R6,500), Pepperclub Umhlanga (R3,800).",
    business:
      "Hilton Durban (CBD, R3,200), Coastlands Umhlanga (R2,400), Premier Hotel King Shaka (R2,100, near airport).",
    family:
      "uShaka Manor Guest House in Umhlanga (R2,400/night, family rooms). Bay Point self-catering in Umhlanga from R3,500/night.",
    adventure:
      "Happy Hippo Backpackers (Berea, R350 dorm). Spot Backpackers in Morningside is closer to the surf (R380).",
  },
  neighbourhoods: [
    {
      name: "Umhlanga Rocks",
      vibe: "Beach village turned upmarket suburb. The Oyster Box, the lighthouse, and the country's best Indian-fine-dining are all here.",
      goodFor: ["Luxury", "Families", "Business"],
    },
    {
      name: "Florida Road",
      vibe: "Restaurant strip with patio bars and the city's best pre-dinner walk.",
      goodFor: ["Eating out", "Bars", "Nightlife"],
    },
    {
      name: "Glenwood",
      vibe: "Leafy student-and-creative pocket near UKZN. Curry houses and coffee roasters.",
      goodFor: ["Long stays", "Coffee", "Authentic curry"],
    },
    {
      name: "Berea",
      vibe: "Old-school colonial Durban — wide jacaranda streets and grand bungalows.",
      goodFor: ["Quiet stays", "Walks", "Botanic Gardens"],
    },
    {
      name: "Ballito",
      vibe: "Beach town 40 minutes north, increasingly the new Umhlanga.",
      goodFor: ["Surf", "Family", "Self-catering"],
    },
  ],
  pois: [
    {
      id: "moses-mabhida",
      name: "Moses Mabhida Stadium",
      category: "landmark",
      lat: -29.8295,
      lng: 31.0301,
      blurb: "The arch you can ride a SkyCar up — or walk, if your legs work.",
      price: "R110 SkyCar · R195 SkyWalk",
      duration: "1 hr",
      image: "https://images.unsplash.com/photo-1583426949043-d8c61c4ec48a?w=800&q=80",
    },
    {
      id: "ushaka",
      name: "uShaka Marine World",
      category: "wildlife",
      lat: -29.8674,
      lng: 31.046,
      blurb: "Aquarium, water park and dolphin shows. The fifth largest aquarium on earth.",
      price: "R220 adult",
      duration: "Full day",
      image: "https://images.unsplash.com/photo-1582035464095-1b65d59b8c91?w=800&q=80",
    },
    {
      id: "golden-mile",
      name: "Golden Mile Promenade",
      category: "beach",
      lat: -29.8459,
      lng: 31.0383,
      blurb: "8km of paved beachfront — surfers, joggers, ice-cream men, the lot.",
      duration: "Sunrise / sunset",
      insider: "Best run is north from uShaka to Suncoast at 06:00 — flat, safe, lit.",
      image: "https://images.unsplash.com/photo-1580649547933-15b50e4e0f87?w=800&q=80",
    },
    {
      id: "umhlanga-lighthouse",
      name: "Umhlanga Lighthouse",
      category: "landmark",
      lat: -29.7263,
      lng: 31.0856,
      blurb: "Red-and-white candy-stripe lighthouse on the Umhlanga Rocks promenade.",
      duration: "30 min",
      image: "https://images.unsplash.com/photo-1547050605-2f268cd5daf0?w=800&q=80",
    },
    {
      id: "victoria-st-market",
      name: "Victoria Street Market",
      category: "food",
      lat: -29.8552,
      lng: 31.013,
      blurb: "Indian spice market opened in 1910 — saffron, masalas, biryanis upstairs.",
      price: "Free entry",
      duration: "1 hr",
      image: "https://images.unsplash.com/photo-1604908554005-ea1f1d4b8c6f?w=800&q=80",
    },
    {
      id: "botanic-gardens",
      name: "Durban Botanic Gardens",
      category: "landmark",
      lat: -29.8458,
      lng: 31.0014,
      blurb: "Africa's oldest surviving botanic garden — orchid house, cycads, picnics on the lawn.",
      price: "Free",
      duration: "2 hrs",
      image: "https://images.unsplash.com/photo-1605649461784-edc01794ee9c?w=800&q=80",
    },
    {
      id: "florida-road",
      name: "Florida Road",
      category: "neighbourhood",
      lat: -29.8273,
      lng: 31.0085,
      blurb: "Verandah restaurants, jazz bars and Durban's best people-watching strip.",
      duration: "Evening",
      image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80",
    },
    {
      id: "drakensberg",
      name: "uKhahlamba-Drakensberg",
      category: "viewpoint",
      lat: -29.4754,
      lng: 29.4694,
      blurb: "UNESCO peaks 2.5 hours west — Tugela Falls is the second-highest in the world.",
      duration: "Day trip",
      image: "https://images.unsplash.com/photo-1536697246787-1f7ae568d89a?w=800&q=80",
    },
    {
      id: "aliwal-shoal",
      name: "Aliwal Shoal",
      category: "wildlife",
      lat: -30.2575,
      lng: 30.8174,
      blurb: "Reef 5km offshore — ragged-tooth sharks, dolphins, sardine run in winter.",
      price: "R2,800 cage dive",
      duration: "Half day",
      image: "https://images.unsplash.com/photo-1564550974352-5c5fc8e93dac?w=800&q=80",
    },
  ],
  articles: [
    {
      title: "Bunny Chow: The Curry-in-a-Loaf That Tells Durban's Story",
      readTime: "7 min read",
      category: "Food",
      excerpt:
        "Born from indentured Indian workers in 1940s Grey Street, the bunny is the most Durban thing you can eat.",
      image: "https://images.unsplash.com/photo-1604908554005-ea1f1d4b8c6f?w=900&q=80",
    },
    {
      title: "Durban for First-Timers: A 48-Hour Local Itinerary",
      readTime: "8 min read",
      category: "Local guide",
      excerpt:
        "Sunrise surf, mid-morning curry, an afternoon at uShaka, and dinner on Florida Road.",
      image: "https://images.unsplash.com/photo-1580649547933-15b50e4e0f87?w=900&q=80",
    },
  ],
  signatureExperience: {
    title: "Sunrise to sunset, the Durban way",
    blurb:
      "5:45am surf at North Beach. 9am bunny chow at Capsicum. Lazy morning at the Botanic Gardens. Late lunch in Glenwood. Promenade run to clear your head. Sundowners at the Oyster Box, with the Indian Ocean glowing pink.",
    image:
      "https://images.unsplash.com/photo-1560359614-870d1a7ea91d?w=1800&q=80&auto=format&fit=crop",
  },
};

export const johannesburg: City = {
  slug: "johannesburg",
  name: "Johannesburg",
  province: "Gauteng",
  tagline: "Built on gold, powered by hustle",
  hero: "https://images.unsplash.com/photo-1577462281852-279cba1cdb13?w=2400&q=80&auto=format&fit=crop",
  heroAlt: "Johannesburg skyline at dusk seen from Northcliff Hill",
  coordinates: { lat: -26.2041, lng: 28.0473, zoom: 11 },
  meta: {
    bestTime: "Apr – Sep (sunny, dry)",
    dailyBudget: "R900 – R2,500",
    airport: "JNB — OR Tambo Intl",
    language: "English, isiZulu, Sesotho, Afrikaans",
    currency: "ZAR · South African Rand",
  },
  intro:
    "Joburg gets dismissed for being unbeautiful. It is not. It is just unfinished — a city that rebuilds itself every decade, then sells the rubble. The mines are closed but the energy is not. Maboneng was a derelict block twelve years ago and is now a galleried Saturday. Constitution Hill is the world's most powerful museum that was once a prison. Stay three days and you will have eaten in three of South Africa's best restaurants and seen more contemporary African art than you will anywhere on the continent.",
  overview: {
    budget:
      "Stay in Maboneng, Melville or Braamfontein. Gautrain runs OR Tambo to Sandton in 15 minutes for R175. Skip Uber inside the CBD on Sundays — go on a guided walk instead.",
    luxury:
      "The Saxon (R12,000+/night, set in a 10-hectare garden) and the Four Seasons The Westcliff (R7,500+) are world-class. Both are the loudest things money can buy in JHB.",
    business:
      "Sandton is the country's largest CBD by GDP — Sandton Convention Centre, JSE, every multinational. Most international visitors don't leave the Sandton-Rosebank-Sandhurst triangle.",
    family:
      "The Lion & Safari Park, Gold Reef City, the Apartheid Museum (older kids), and Lesedi Cultural Village — all do half-days. Avoid central CBD with kids.",
    adventure:
      "Magaliesberg is 90 minutes north — abseiling, kloofing, 4x4. The Cradle of Humankind is 45 minutes — Sterkfontein caves are the real deal.",
  },
  safety: {
    daytime: 56,
    night: 32,
    tourist: 58,
    tips: {
      budget:
        "Stay in Maboneng or Melville with eyes open during the day. Use Uber at night. The CBD is for guided walks (Past Experiences runs excellent ones).",
      luxury:
        "Sandton and Rosebank are the safest zones — they're effectively the city's downtown for visitors. Use the hotel's transfer service for any after-dark movement.",
      business:
        "Sandton is fine on foot during business hours and into early evening. Park inside hotel garages — never on the street.",
      family:
        "Stay in Sandton or the leafy north (Hyde Park, Sandhurst). Avoid the CBD with children. Apartheid Museum and Constitution Hill are both very safe with security.",
      adventure:
        "Drive to Magaliesberg yourself — most adventure operators include transfers if you don't.",
    },
  },
  transport: {
    budget:
      "Gautrain is the country's only proper rapid transit — OR Tambo to Sandton in 15 min, R175. Otherwise Uber, which is reliable and cheap (R60–R200).",
    luxury:
      "Most luxury hotels include airport transfers. Day driver R1,800. Helicopter from OR Tambo to Sun City R28,000 (4 pax).",
    business:
      "Uber Black is the default. Gautrain works for the airport in business hours. Sandton parking R30/hr.",
    family:
      "Hire a car at OR Tambo. The N1 to Pretoria, the N3 to Sun City, all easy. GPS is essential — Joburg sprawl makes London look compact.",
    adventure:
      "Self-drive everywhere. The N4 west to Magaliesberg or the R512 to the Cradle are both <1hr. Your hire car works fine.",
  },
  food: {
    budget:
      "Mzansi shisa nyama (BBQ) at Mzansi Restaurant, Soweto. Pata pata in Maboneng for jazz and grill. Yeoville Market for West African food.",
    luxury:
      "Marble in Rosebank (best restaurant in SA per most lists), Saint in Sandton (Italian), Mosaic at the Orient (Pretoria, fine dining tasting menu).",
    business:
      "DW Eleven-13 in Dunkeld for client dinners. The Grillhouse in Rosebank for steak. Both have private dining rooms.",
    family:
      "Sneakers Diner in Sandton (kids love it). The Foundry in Parktown North has a massive garden. Picnics at the Walter Sisulu Botanical Garden.",
    adventure:
      "Pre-hike: Doppio Zero in Bryanston for big breakfasts. Post-hike: Cube Tasting Kitchen in Parkhurst for a 12-course splurge.",
  },
  activities: {
    budget:
      "Apartheid Museum (R150), Constitution Hill (R65), Maboneng Sunday Market (free), Soweto walking tour (R600 with guide).",
    luxury:
      "Private helicopter to Sun City (day return R28,000, 4 pax), private wine pairing dinner at the Saxon (R3,800/person).",
    business:
      "Helicopter golf transfer to Pearl Valley or Leopard Creek. Sandton Convention Centre is the country's busiest business venue.",
    family:
      "Lion & Safari Park (R295 adult), Gold Reef City (R295), Walter Sisulu Botanical Garden (R85). All half-days.",
    adventure:
      "Magaliesberg abseil (R750), Cradle of Humankind caves + tour (R200 entry), Soweto cycle tour (R580 inc. lunch), 4x4 day at the Field & Stream (R1,800).",
  },
  stay: {
    budget:
      "Once in Joburg (Rosebank, R650 dorm), Maboneng Studio Apartments (R900), 12 Decades Hotel (R1,200, themed rooms each).",
    luxury:
      "The Saxon (R12,000+, multiple villas), Four Seasons The Westcliff (R7,500+), the Houghton Hotel (R5,500+, golf course views).",
    business:
      "Radisson Blu Sandton (R3,400), the Maslow Sandton (R3,200), DaVinci Hotel & Suites (R4,800, Nelson Mandela Square).",
    family:
      "Peech Hotel in Melrose (R3,800/night, garden suites). Sandton family suites at the Sandton Sun (R4,200).",
    adventure:
      "Curiocity backpackers in Maboneng (R280 dorm). Liz at Lancaster guest house in Craighall Park is an SA institution (R1,400).",
  },
  neighbourhoods: [
    {
      name: "Sandton",
      vibe: "Africa's richest square mile. Skyscrapers, the JSE, and Nelson Mandela Square.",
      goodFor: ["Business", "Luxury", "Shopping"],
    },
    {
      name: "Rosebank",
      vibe: "Cleaner, leafier and slightly cooler than Sandton. Great Sunday market under the gallery.",
      goodFor: ["Art", "Coffee", "Walkability"],
    },
    {
      name: "Maboneng",
      vibe: "CBD reclaimed — galleries, rooftop bars, design studios. A Joburg comeback story.",
      goodFor: ["Creative travellers", "Sunday markets", "Street art"],
      avoid: "On foot late at night",
    },
    {
      name: "Melville",
      vibe: "Boho, low-rise, university-adjacent. 7th Street is one of the country's most underrated bar strips.",
      goodFor: ["Long stays", "Bars", "Authentic Joburg"],
    },
    {
      name: "Soweto",
      vibe: "Township of 1.3 million people, two Nobel laureates' street, and the country's best shisa nyama.",
      goodFor: ["History", "Food", "Cycling tours"],
    },
    {
      name: "Parkhurst",
      vibe: "Tree-lined village in the leafy north — boutique shops, restaurants, calm.",
      goodFor: ["Slow weekends", "Eating", "Boutique stays"],
    },
  ],
  pois: [
    {
      id: "apartheid-museum",
      name: "Apartheid Museum",
      category: "art",
      lat: -26.2369,
      lng: 28.0086,
      blurb: "The country's most important museum. Three to four hours, minimum.",
      price: "R150",
      duration: "3–4 hrs",
      insider: "Buy your ticket online — it determines whether you enter as 'white' or 'non-white'.",
      image: "https://images.unsplash.com/photo-1605264522041-9fa0e6b894e7?w=800&q=80",
    },
    {
      id: "constitution-hill",
      name: "Constitution Hill",
      category: "landmark",
      lat: -26.187,
      lng: 28.0432,
      blurb: "Old Fort prison turned home of the Constitutional Court. Mandela was held here.",
      price: "R65",
      duration: "2 hrs",
      image: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80",
    },
    {
      id: "maboneng",
      name: "Maboneng Precinct",
      category: "neighbourhood",
      lat: -26.2046,
      lng: 28.0588,
      blurb: "Galleries, rooftop bars and Sunday markets — Joburg's downtown comeback.",
      duration: "Half day",
      image: "https://images.unsplash.com/photo-1580650-aa6c5fd02ce0?w=800&q=80",
    },
    {
      id: "soweto",
      name: "Soweto · Vilakazi Street",
      category: "neighbourhood",
      lat: -26.2378,
      lng: 27.9069,
      blurb: "The only street in the world with two Nobel Peace Prize winners. Mandela's house is now a museum.",
      price: "R100 entry · R580 cycle tour",
      duration: "Half day",
      image: "https://images.unsplash.com/photo-1547035859-e1ce04f3c25f?w=800&q=80",
    },
    {
      id: "cradle",
      name: "Cradle of Humankind",
      category: "landmark",
      lat: -26.0166,
      lng: 27.7338,
      blurb: "UNESCO World Heritage site — the Sterkfontein caves and Maropeng visitor centre.",
      price: "R200",
      duration: "Half day",
      image: "https://images.unsplash.com/photo-1570461047180-4e08b8de1b6c?w=800&q=80",
    },
    {
      id: "rosebank-market",
      name: "Rosebank Sunday Market",
      category: "food",
      lat: -26.146,
      lng: 28.043,
      blurb: "300+ stalls under the gallery — best Sunday spend in the city.",
      duration: "2 hrs",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    },
    {
      id: "lion-park",
      name: "Lion & Safari Park",
      category: "wildlife",
      lat: -25.9714,
      lng: 27.9236,
      blurb: "45 minutes from town — lions, hyenas, cheetah self-drive or guided.",
      price: "R295 adult",
      duration: "Half day",
      image: "https://images.unsplash.com/photo-1551272744-95dc62d80fd5?w=800&q=80",
    },
    {
      id: "sandton-square",
      name: "Nelson Mandela Square",
      category: "landmark",
      lat: -26.1066,
      lng: 28.0568,
      blurb: "The 6m bronze Madiba is the city's most photographed sculpture.",
      duration: "30 min",
      image: "https://images.unsplash.com/photo-1577462281852-279cba1cdb13?w=800&q=80",
    },
    {
      id: "northcliff-hill",
      name: "Northcliff Hill",
      category: "viewpoint",
      lat: -26.151,
      lng: 27.974,
      blurb: "Highest natural point in Johannesburg. Sunset is the move.",
      duration: "1 hr",
      image: "https://images.unsplash.com/photo-1577462281852-279cba1cdb13?w=800&q=80",
    },
  ],
  articles: [
    {
      title: "Joburg in Three Days, by Someone Who Loves It",
      readTime: "10 min read",
      category: "Local guide",
      excerpt:
        "It's the most misunderstood city in South Africa. It is also the best one for restaurants, art, and nightlife.",
      image: "https://images.unsplash.com/photo-1577462281852-279cba1cdb13?w=900&q=80",
    },
    {
      title: "A Soweto Day, From the Inside",
      readTime: "8 min read",
      category: "Culture",
      excerpt:
        "Cycle the streets, eat at the original kota stand, and stand outside the house Mandela came home to.",
      image: "https://images.unsplash.com/photo-1547035859-e1ce04f3c25f?w=900&q=80",
    },
  ],
  signatureExperience: {
    title: "The Joburg you don't expect",
    blurb:
      "Constitution Hill at 9am. Coffee in Maboneng. The Apartheid Museum (allow three hours). Late lunch at Marble. Sundowners at Northcliff. Dinner at Saint in Sandton, then drinks at the rooftop of The Marc.",
    image:
      "https://images.unsplash.com/photo-1577462281852-279cba1cdb13?w=1800&q=80&auto=format&fit=crop",
  },
};

export const pretoria: City = {
  slug: "pretoria",
  name: "Pretoria",
  province: "Gauteng",
  tagline: "Jacarandas, embassies, and unhurried mornings",
  hero: "https://images.unsplash.com/photo-1605264522041-9fa0e6b894e7?w=2400&q=80&auto=format&fit=crop",
  heroAlt: "Union Buildings in Pretoria with jacaranda trees in spring bloom",
  coordinates: { lat: -25.7479, lng: 28.2293, zoom: 12 },
  meta: {
    bestTime: "Sep – Nov (jacaranda season)",
    dailyBudget: "R600 – R1,800",
    airport: "JNB — OR Tambo (45 min)",
    language: "English, Afrikaans, Sesotho",
    currency: "ZAR · South African Rand",
  },
  intro:
    "Pretoria is what Joburg's older sibling would have become if it had gone into government instead of mining. Slower, leafier, more deliberate. In October the city turns purple — 70,000 jacaranda trees flower at once and you understand why people who live here never quite leave. The Union Buildings still run the country, the Voortrekker Monument still divides opinion, and the Friday morning market in Hatfield still makes the best breakfast in Gauteng.",
  overview: {
    budget:
      "Stay in Hatfield (student-and-embassy district). Use the Gautrain — Pretoria Station to Sandton is 35 minutes, R110. Eat at Cafe Riche on Church Square (the city's oldest cafe).",
    luxury:
      "Mount Grace Country House (45 minutes north) for proper old-school luxury. In town, the Sheraton Pretoria opposite the Union Buildings is the city's grand hotel.",
    business:
      "Embassies, diplomatic missions and the Department of International Relations are all here. Most government meetings happen here, not Joburg.",
    family:
      "Pretoria Zoo is one of the largest in the world. The National Botanical Garden has waterfalls, a canopy walk, and weekend music. Both excellent half-days.",
    adventure:
      "Dinokeng Big Five reserve is 45 minutes north — proper safari. The Magaliesberg is closer here than from Joburg.",
  },
  safety: {
    daytime: 70,
    night: 50,
    tourist: 68,
    tips: {
      budget:
        "Hatfield, Brooklyn and Menlyn are safe day and night. Avoid central CBD after dark.",
      luxury:
        "Brooklyn, Waterkloof and Menlyn are the safest zones — most embassies and hotels are here.",
      business:
        "Brooklyn Bridge and Menlyn Maine are fine to walk between. The Hatfield Plaza area is safe and lively in the evening.",
      family:
        "All major attractions (Zoo, Botanical Garden, Union Buildings) are very safe with families. Stay in Brooklyn or Waterkloof.",
      adventure:
        "Drive yourself to Dinokeng or the Cullinan Mine. All proper tourist routes are well-signed and patrolled.",
    },
  },
  transport: {
    budget:
      "Gautrain to Pretoria Station, then Uber from there. Most attractions are 15-min drives. Re-A-Vaya bus runs the major corridors.",
    luxury:
      "Day driver R1,800. From OR Tambo direct to Pretoria is 50 minutes via the Gautrain (R200) or 45 minutes by car.",
    business:
      "Embassies and government departments are clustered in the Arcadia / Sunnyside / Brooklyn triangle — Uber covers all of them.",
    family:
      "Car hire is easiest, particularly for weekend trips to Dinokeng or Sun City.",
    adventure:
      "Self-drive — Dinokeng, Cullinan diamond mine and the Magaliesberg are all under an hour from town.",
  },
  food: {
    budget:
      "Cafe Riche on Church Square (R65 breakfast). Hatfield Plaza for cheap eats and student-priced beers. Cool Runnings in Hatfield for jerk chicken.",
    luxury:
      "Mosaic at the Orient (45 min south, fine dining tasting menu R1,800). Cynthia's in Brooklyn for the city's best Italian.",
    business:
      "The Capital Menlyn Maine for client dinners. Cafe 41 in Brooklyn for breakfast meetings.",
    family:
      "Pappas on the Square in Hatfield (kids' menu, big garden). The Lavender Blue tea garden in Faerie Glen has a play area.",
    adventure:
      "Coalition Coffee for early starts. The 1872 Whisky Bar in Hatfield post-trail.",
  },
  activities: {
    budget:
      "Union Buildings gardens (free), Voortrekker Monument (R85), National Zoological Garden (R150), Church Square walking tour.",
    luxury:
      "Private tour of the Cullinan diamond mine (R3,800/person), helicopter day trip to Pilanesberg (R12,000 inc. game drive).",
    business:
      "Pretoria Country Club is the country's oldest. The Capital Menlyn has private boardrooms 15 minutes from any embassy.",
    family:
      "Pretoria Zoo (R150 adult, R100 child), National Botanical Garden (R95), Maropeng Cradle of Humankind (R200, 30 min from PTA).",
    adventure:
      "Dinokeng Big Five day safari (R2,400 inc. transfers), Cullinan mine underground tour (R695), kloofing in the Magaliesberg (R950).",
  },
  stay: {
    budget:
      "1322 Backpackers International (Hatfield, R280 dorm). Court Classique Suite Hotel (R1,400). Faircity Roodevallei (R1,200, country setting).",
    luxury:
      "Sheraton Pretoria (R3,800), Mount Grace Country House (R5,200, 45 min north), the Castello Di Monte boutique villa (R4,500).",
    business:
      "The Capital Menlyn Maine (R3,200), Protea Hotel Fire & Ice Menlyn (R2,400), the Sheraton (R3,800, opposite Union Buildings).",
    family:
      "Manor Boutique Hotel in Brooklyn (R3,200/night, family suites). Faircity Roodevallei has a kids' farm and big lawn (R2,200).",
    adventure:
      "1322 Backpackers (R280 dorm). Mount Amanzi resort 35 min north has its own river and adventure activities (R1,800).",
  },
  neighbourhoods: [
    {
      name: "Hatfield",
      vibe: "Embassy district crossed with student town. The city's most walkable nightlife.",
      goodFor: ["Long stays", "Embassies", "Bars"],
    },
    {
      name: "Brooklyn",
      vibe: "Leafy, wealthy, restaurant-heavy. Brooklyn Mall is the safest mall in Gauteng.",
      goodFor: ["Luxury", "Families", "Restaurants"],
    },
    {
      name: "Waterkloof",
      vibe: "Old-money diplomatic suburb. Wide streets and military attaché residences.",
      goodFor: ["Quiet stays", "Walks", "Boutique stays"],
    },
    {
      name: "Menlyn",
      vibe: "Mall-and-business hub. Menlyn Maine is the country's first 'green' precinct.",
      goodFor: ["Business", "Shopping", "Family"],
    },
    {
      name: "Centurion",
      vibe: "Halfway between Joburg and Pretoria. SuperSport Park stadium and big golf estates.",
      goodFor: ["Sport", "Self-catering", "Long-stay business"],
    },
  ],
  pois: [
    {
      id: "union-buildings",
      name: "Union Buildings",
      category: "landmark",
      lat: -25.7406,
      lng: 28.2118,
      blurb: "Seat of the South African government. The Mandela statue stands 9m above the lawns.",
      price: "Free",
      duration: "1 hr",
      image: "https://images.unsplash.com/photo-1605264522041-9fa0e6b894e7?w=800&q=80",
    },
    {
      id: "voortrekker-monument",
      name: "Voortrekker Monument",
      category: "landmark",
      lat: -25.7763,
      lng: 28.1751,
      blurb: "Granite monument to the 1830s Great Trek. Controversial, important, worth visiting.",
      price: "R85",
      duration: "2 hrs",
      image: "https://images.unsplash.com/photo-1565542876320-c08c0e62a83c?w=800&q=80",
    },
    {
      id: "freedom-park",
      name: "Freedom Park",
      category: "landmark",
      lat: -25.7806,
      lng: 28.1855,
      blurb: "The post-apartheid counterpoint to the Voortrekker — wall of remembrance, isivivane garden.",
      price: "R85",
      duration: "2 hrs",
      image: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80",
    },
    {
      id: "national-zoo",
      name: "National Zoological Garden",
      category: "wildlife",
      lat: -25.7372,
      lng: 28.189,
      blurb: "85 hectares, 700 species, includes a cable car over the gorges.",
      price: "R150 adult",
      duration: "Half day",
      image: "https://images.unsplash.com/photo-1551272744-95dc62d80fd5?w=800&q=80",
    },
    {
      id: "botanical-garden-pta",
      name: "National Botanical Garden",
      category: "landmark",
      lat: -25.7344,
      lng: 28.2783,
      blurb: "76 hectares with a quartzite waterfall and a 75m canopy walk.",
      price: "R95",
      duration: "2 hrs",
      image: "https://images.unsplash.com/photo-1591343395082-e120087004b4?w=800&q=80",
    },
    {
      id: "church-square",
      name: "Church Square",
      category: "landmark",
      lat: -25.7461,
      lng: 28.1881,
      blurb: "The original heart of the city — Paul Kruger statue, Cafe Riche, Old Capitol Theatre.",
      price: "Free",
      duration: "45 min",
      image: "https://images.unsplash.com/photo-1577462281852-279cba1cdb13?w=800&q=80",
    },
    {
      id: "cullinan",
      name: "Cullinan Diamond Mine",
      category: "landmark",
      lat: -25.6764,
      lng: 28.5202,
      blurb: "Where the world's largest diamond was found. Underground tours daily.",
      price: "R695",
      duration: "Half day",
      image: "https://images.unsplash.com/photo-1605264522041-9fa0e6b894e7?w=800&q=80",
    },
    {
      id: "dinokeng",
      name: "Dinokeng Game Reserve",
      category: "wildlife",
      lat: -25.4173,
      lng: 28.4173,
      blurb: "Self-drive Big Five reserve, 45 minutes north of Pretoria.",
      price: "R2,400 day safari",
      duration: "Full day",
      image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80",
    },
    {
      id: "hatfield-square",
      name: "Hatfield Square",
      category: "neighbourhood",
      lat: -25.7479,
      lng: 28.2376,
      blurb: "Embassy and student crossroads — restaurants, bars, the Gautrain station.",
      duration: "Evening",
      image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80",
    },
  ],
  articles: [
    {
      title: "Pretoria's Jacaranda Season: When and Where",
      readTime: "5 min read",
      category: "Seasonal",
      excerpt:
        "Mid-October to mid-November the city turns purple. Here's where the bloom is densest and the photographs are best.",
      image: "https://images.unsplash.com/photo-1605264522041-9fa0e6b894e7?w=900&q=80",
    },
    {
      title: "A Quiet Pretoria Weekend, Two Hours From Sandton",
      readTime: "7 min read",
      category: "Local guide",
      excerpt:
        "Slow Saturdays, Cullinan diamonds, a Big Five reserve and the country's oldest cafe.",
      image: "https://images.unsplash.com/photo-1565542876320-c08c0e62a83c?w=900&q=80",
    },
  ],
  signatureExperience: {
    title: "Pretoria, on a Saturday in October",
    blurb:
      "Breakfast at Cafe Riche on Church Square. The Union Buildings under jacaranda. A guided tour of Freedom Park. Late lunch in Brooklyn. The Botanical Garden canopy walk before sunset. Dinner at Cynthia's, with a glass of South African chenin.",
    image:
      "https://images.unsplash.com/photo-1605264522041-9fa0e6b894e7?w=1800&q=80&auto=format&fit=crop",
  },
};

export const cities: Record<string, City> = {
  "cape-town": capeTown,
  durban,
  johannesburg,
  pretoria,
};

export const cityList = Object.values(cities);
