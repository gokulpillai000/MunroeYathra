export const packagesData = [
  {
    id: "sunset-canoe-cruise",
    title: "Sunset Canoe Cruise",
    slug: "sunset-canoe-cruise",
    category: "canoe",
    duration: "3 Hours",
    price: 1000,
    rating: 4.9,
    reviewsCount: 148,
    image: "/images/canoe.jpg",
    featured: true,
    highlights: ["Traditional open canoe", "Mangrove canopy tunnels", "Golden hour sunset viewing", "Local guide storytelling"],
    inclusions: ["Guided tour", "Life jacket", "Complimentary tender coconut water", "Traditional snacks"],
    exclusions: ["Hotel pickup/drop", "Personal expenses", "Camera fees"],
    itinerary: [
      { time: "04:00 PM", title: "Reporting & Safety Briefing", description: "Meet at the main boat jetty. Collect life jackets and undergo a brief safety check with your guide." },
      { time: "04:15 PM", title: "Backwater Canoe Cruise", description: "Board the traditional canoe and paddle down the wide waterways, entering narrow palm-fringed village canals." },
      { time: "05:00 PM", title: "Mangrove Forest Navigation", description: "Glide under the dense mangrove arches. Spot local flora, migratory birds, and crabs." },
      { time: "05:45 PM", title: "Sunset Point Viewing", description: "Reach the confluence of Ashtamudi Lake for a breathtaking, uninterrupted sunset photo session." },
      { time: "07:00 PM", title: "Return Jetty Drop-off", description: "Head back to the jetty while enjoying traditional hot tea and local snacks." }
    ],
    safety: ["Always wear your life jacket.", "Keep hands inside the boat during narrow crossings.", "Avoid standing up in the canoe."],
    cancellation: "Cancel up to 24 hours in advance for a full refund. No refunds for cancellations within 24 hours of departure."
  },
  {
    id: "sunrise-kayaking-tour",
    title: "Sunrise Kayaking Adventure",
    slug: "sunrise-kayaking-tour",
    category: "kayak",
    duration: "2.5 Hours",
    price: 1200,
    rating: 4.8,
    reviewsCount: 96,
    image: "/images/kayak.jpg",
    featured: true,
    highlights: ["Single/double sit-on-top kayak", "Explore narrow shallow canals", "Migratory bird watching", "Morning peaceful waters"],
    inclusions: ["Premium kayak & paddle", "Certified safety escort", "Dry bag for valuables", "Refreshments"],
    exclusions: ["Meals", "Tips"],
    itinerary: [
      { time: "05:30 AM", title: "Early Morning Gathering", description: "Meet at the kayak launching point for equipment assignment and paddling tutorial." },
      { time: "06:00 AM", title: "Sunrise Launch", description: "Paddle out as the sky turns orange. Experience the calmest water of the day." },
      { time: "06:45 AM", title: "Narrow Canal Exploration", description: "Navigate tiny canals inaccessible to motorized boats. Observe villagers waking up." },
      { time: "07:30 AM", title: "Bird Sanctuary Spotting", description: "Observe egrets, kingfishers, and herons feeding in the early morning." },
      { time: "08:00 AM", title: "Return & Kerala Breakfast", description: "Return to base and enjoy a warm traditional Kerala breakfast (Puttu/Idiyappam)." }
    ],
    safety: ["Basic swimming ability recommended.", "Follow the safety escort instructions at all times.", "Wear sun protection."],
    cancellation: "Full refund if cancelled due to heavy rain or weather warnings. Standard 24-hour cancellation rules apply."
  },
  {
    id: "village-life-experience",
    title: "Full-Day Village Life Experience",
    slug: "village-life-experience",
    category: "village",
    duration: "7 Hours",
    price: 2500,
    rating: 4.9,
    reviewsCount: 112,
    image: "/images/village.jpg",
    featured: true,
    highlights: ["Coir spinning & weaving demo", "Traditional hook fishing", "Authentic sadhya lunch", "Canoe tour included"],
    inclusions: ["All activity fees", "English-speaking village guide", "Traditional Sadhya lunch on banana leaf", "Canoe ride"],
    exclusions: ["Alcoholic beverages", "Personal purchases"],
    itinerary: [
      { time: "09:00 AM", title: "Welcome & Coir Making Demo", description: "Start the day at a local coir spinning unit. Try your hand at spinning coconut husk fibers." },
      { time: "10:30 AM", title: "Village Walk & Agriculture Tour", description: "Walk through coconut groves and banana plantations. Learn about spice plants and local farming." },
      { time: "12:00 PM", title: "Traditional Fishing Lesson", description: "Join a local fisherman to learn cast net and hook-and-line fishing in the canals." },
      { time: "01:00 PM", title: "Authentic Sadhya Lunch", description: "Savor a delicious multi-course vegetarian feast served on a fresh banana leaf." },
      { time: "02:30 PM", title: "Shady Canoe Cruise", description: "Relax on a 2-hour guided canoe cruise through the quietest interior water pathways." },
      { time: "04:00 PM", title: "Tea & Wrap-up", description: "Conclude the day with local tea and fresh banana fritters at a village tea shop." }
    ],
    safety: ["Wear comfortable walking shoes.", "Stay hydrated.", "Respect local village customs and privacy."],
    cancellation: "Cancel up to 48 hours in advance for a full refund."
  },
  {
    id: "romantic-houseboat-cruise",
    title: "Premium Backwater Houseboat Day Cruise",
    slug: "romantic-houseboat-cruise",
    category: "houseboat",
    duration: "5 Hours",
    price: 6000,
    rating: 4.7,
    reviewsCount: 64,
    image: "/images/houseboat.jpg",
    featured: false,
    highlights: ["Exclusive private houseboat", "Sailing on Ashtamudi Lake", "Fresh fish fry lunch", "Relaxing upper deck views"],
    inclusions: ["Private houseboat charter", "Welcome drinks & snacks", "Chef-prepared traditional lunch", "Evening tea"],
    exclusions: ["Overnight stay options", "Additional food orders"],
    itinerary: [
      { time: "11:30 AM", title: "Boarding & Welcome Drinks", description: "Embark on our luxury wooden houseboat. Sip fresh coconut water as we cast off." },
      { time: "12:00 PM", title: "Ashtamudi Lake Sailing", description: "Cruise through the deep waters of Ashtamudi Lake. Take in the panoramic views of coconut plantations." },
      { time: "01:30 PM", title: "Traditional Seafood Feast", description: "Chef serves fresh Pearl Spot fish fry (Karimeen Pollichathu) along with red rice and curries." },
      { time: "03:00 PM", title: "Relaxing Upper Deck Cruise", description: "Lounge on the upper deck chairs, reading or capturing photos of the serene waterways." },
      { time: "04:30 PM", title: "Return to Jetty", description: "Cruise back to the starting point with hot tea, banana fritters, and memories of a lifetime." }
    ],
    safety: ["Do not lean over rails.", "Stay in designated passenger zones.", "Life jackets available on board."],
    cancellation: "Cancel up to 72 hours in advance for a full refund."
  }
];
