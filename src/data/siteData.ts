export const CONTACT_INFO = {
  brandName: "Waste Recyclist",
  tagline: "Protecting the environment through waste management",
  region: "Delhi NCR",
  officeAddress: "C-271, Falcon Apartment, Abul Fazal Enclave Part-2, Jamia Nagar, South Delhi 110025",
  mrfAddress: "Khasra No-349, Asgerpur Noida 128, Noida 201304",
  phones: ["+91-7827666860", "+91-9650207691"],
  emails: ["shahnawaz@wasterecyclist.com", "wasterecyclist@gmail.com"],
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.748057288673!2d77.3698188!3d28.5172224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce63ec0db5db9%3A0xe65ff9bc8d5b88ad!2sAsgerpur%2C%20Noida%2C%20Uttar%20Pradesh%20201304!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  officeMapsUrl:
    "https://maps.google.com/?q=Abul+Fazal+Enclave+Part+2,+Jamia+Nagar,+South+Delhi+110025",
  mrfMapsUrl:
    "https://maps.google.com/?q=Khasra+No+349,+Asgerpur,+Noida+201304",
};

export const DOWNLOADS = [
  {
    id: "company-profile",
    title: "Company Profile (PDF)",
    description: "Overview of Waste Recyclist, four operating pillars, leadership, and partner record.",
    href: "/downloads/Waste-Recyclist-Company-Profile.pdf",
    filename: "Waste-Recyclist-Company-Profile.pdf",
    meta: "Overview · PDF",
  },
  {
    id: "sop-9-step",
    title: "SOP — 9-Step Waste Management Programme (PDF)",
    description: "Field-tested operating protocol from baseline waste audit to monthly climate disclosure.",
    href: "/downloads/SOP-9-Step-Waste-Management-Programme.pdf",
    filename: "SOP-9-Step-Waste-Management-Programme.pdf",
    meta: "Operations · PDF",
  },
  {
    id: "brsr-guide",
    title: "BRSR Principle 6 Field Guide (PDF)",
    description: "Mapping monthly waste and GHG records directly to SEBI BRSR Principle 6, GRI 306, and CDP.",
    href: "/downloads/BRSR-Principle-6-Field-Guide.pdf",
    filename: "BRSR-Principle-6-Field-Guide.pdf",
    meta: "Compliance · PDF",
  },
  {
    id: "sample-monthly-report",
    title: "Sample Monthly Report (PDF)",
    description: "The Golden Palms Hotel & Spa, Patparganj, Delhi — March 2026 complete monthly record.",
    href: "/downloads/Sample-Monthly-Report-Golden-Palms-March-2026.pdf",
    filename: "Sample-Monthly-Report-Golden-Palms-March-2026.pdf",
    meta: "Case Study · PDF",
  },
  {
    id: "carbon-methodology",
    title: "Carbon Footprint & 10x Neutralisation Methodology (PDF)",
    description: "TERI-SAS guided Scope 1, 2, 3 audit framework and IPCC five-pool biomass accounting.",
    href: "/downloads/Carbon-10x-Neutralisation-Methodology.pdf",
    filename: "Carbon-10x-Neutralisation-Methodology.pdf",
    meta: "Methodology · PDF",
  },
];

export interface SDGInfo {
  number: number;
  title: string;
  color: string;
  alignment: string;
}

export const SDG_LIST: SDGInfo[] = [
  {
    number: 3,
    title: "Good Health & Well-Being",
    color: "#4C9F38",
    alignment: "Worker safety protocols, PPE compliance, Litpik ergonomic tools, and reduced exposure to toxic landfill runoff.",
  },
  {
    number: 4,
    title: "Quality Education",
    color: "#C5192D",
    alignment: "Green Ambassadors Clubs for grades 7–10, university leadership programmes with Jamia Millia Islamia and TERI-SAS guidance, and workforce skill training.",
  },
  {
    number: 5,
    title: "Gender Equality",
    color: "#FF3A21",
    alignment: "60%+ women participation target in forestry, nursery management, and medicinal/cosmetic processing under the 10x neutralisation model.",
  },
  {
    number: 6,
    title: "Clean Water & Sanitation",
    color: "#26BDE2",
    alignment: "Water testing inside school labs, reduced leachate contamination from landfills, and clean sanitation workflows.",
  },
  {
    number: 8,
    title: "Decent Work & Economic Growth",
    color: "#A21942",
    alignment: "250+ waste workers formalised with municipal ID cards, 4,000+ individuals trained, and dignified livelihoods in the circular value chain.",
  },
  {
    number: 11,
    title: "Sustainable Cities & Communities",
    color: "#FD9D24",
    alignment: "Urban circular waste systems across RWAs, hotels, business parks, and municipal partnerships in Delhi NCR, plus urban city forests.",
  },
  {
    number: 12,
    title: "Responsible Consumption & Production",
    color: "#BF8B2E",
    alignment: "End-to-end segregation, composting, MRF expertise, EPR fulfilment, upcycled products, and the 4R hierarchy.",
  },
  {
    number: 13,
    title: "Climate Action",
    color: "#3F7E44",
    alignment: "TERI-guided carbon footprint audits, up to 10x neutralisation strategy, and monthly verified CO2e avoidance reporting.",
  },
  {
    number: 15,
    title: "Life on Land",
    color: "#56C02B",
    alignment: "Native urban plantations, biodiversity habitat for birds, insects, bees, and small mammals, and five-pool soil organic carbon enhancement.",
  },
  {
    number: 17,
    title: "Partnerships for the Goals",
    color: "#19486A",
    alignment: "Long-term collaboration across MCD, MCG, OneStage, Saahas, CII, Naaz Foundation, Bal Vikash Dhara, TERI-SAS, corporates, and RWAs.",
  },
];

export const SDG_COLOR_MAP: Record<number, string> = Object.fromEntries(
  SDG_LIST.map((s) => [s.number, s.color])
);

export const HOME_PILLARS = [
  {
    num: "01",
    title: "Circular Waste Systems",
    subline: "End-to-end recovery for bulk generators.",
    body: "End-to-end management for hotels, campuses, business parks, and residential societies. Collection, segregation, composting, MRF expertise, EPR compliance, and monthly impact reporting.",
    sdgs: [11, 12, 3],
  },
  {
    num: "02",
    title: "Carbon Footprint & Neutralisation",
    subline: "Measure, neutralise, and verify.",
    body: "TERI-guided audit methodology, with up to 10x offset potential per hectare. Scope 1, 2, 3 measurement. Five-pool biomass accounting. Biannual offset certificates.",
    sdgs: [13, 15, 11],
  },
  {
    num: "03",
    title: "Workforce & Community Training",
    subline: "Dignity, safety, and operational skill.",
    body: "4,000+ workers trained. 250+ formally ID-card verified. Waste worker safety, machinery operations, housekeeping capacity building, RWA behaviour change.",
    sdgs: [8, 4, 5],
  },
  {
    num: "04",
    title: "Schools & Academic Programmes",
    subline: "Next-generation field science.",
    body: "Green Ambassadors clubs, university curriculum partnerships, student-led climate action. Grades 7–12. Live lab experiments. Plantation and water testing. Leadership development.",
    sdgs: [4, 13, 15],
  },
];

export interface MetricTile {
  value: string;
  countTarget?: number;
  suffix?: string;
  label: string;
  detail: string;
}

export const HOME_METRICS: MetricTile[] = [
  {
    value: "4,000+",
    countTarget: 4000,
    suffix: "+",
    label: "Individuals trained",
    detail: "Waste workers, housekeeping staff, community members",
  },
  {
    value: "470",
    countTarget: 470,
    suffix: "",
    label: "Waste worker shops engaged",
    detail: "Plastic-Free Gurugram, OneStage",
  },
  {
    value: "700",
    countTarget: 700,
    suffix: "",
    label: "Housekeeping staff trained",
    detail: "25 RWAs, Plastic-Free Gurugram",
  },
  {
    value: "92%",
    countTarget: 92,
    suffix: "%",
    label: "Landfill diversion",
    detail: "The Golden Palms Hotel, March 2026",
  },
  {
    value: "3,881 kg CO2e",
    countTarget: 3881,
    suffix: " kg CO2e",
    label: "Emissions avoided",
    detail: "The Golden Palms Hotel, March 2026",
  },
  {
    value: "250+",
    countTarget: 250,
    suffix: "+",
    label: "Workers formalised",
    detail: "ID cards facilitated via municipal approval",
  },
];

export const HOME_SERVICE_TEASERS = [
  {
    title: "Waste Management",
    subline: "Doorstep to final recovery.",
    body: "Collection, segregation, composting, and compliance for bulk generators.",
    to: "/services/circular-waste",
    sdgs: [11, 12, 3],
    icon: "Recycle",
  },
  {
    title: "Carbon Footprint & 10x Offset",
    subline: "Measure. Neutralise. Verify.",
    body: "TERI-guided audit with up to 10x offset potential per hectare.",
    to: "/carbon",
    sdgs: [13, 15, 11],
    icon: "Trees",
  },
  {
    title: "Monthly Impact Reporting",
    subline: "A climate record, every month.",
    body: "BRSR-, GRI-, and CDP-formatted disclosure from your own waste data.",
    to: "/impact/reporting",
    sdgs: [12, 13, 15],
    icon: "FileSpreadsheet",
  },
  {
    title: "Workforce Training",
    subline: "Safety, machinery, and livelihood.",
    body: "4,000+ workers trained across the value chain.",
    to: "/services/worker-training",
    sdgs: [8, 4, 5],
    icon: "HardHat",
  },
  {
    title: "School & Academic Programmes",
    subline: "Student-led climate action.",
    body: "Green Ambassadors and university partnerships. Live lab experiments, field science.",
    to: "/services/training-education",
    sdgs: [4, 13, 15],
    icon: "GraduationCap",
  },
  {
    title: "Advisory & EPR",
    subline: "Compliance and circular design.",
    body: "Waste audits, EPR fulfilment, MRF advisory, program design.",
    to: "/services/advisory-innovation",
    sdgs: [12, 11, 17],
    icon: "Compass",
  },
];

export const GOLDEN_PALMS_CASE = {
  client: "The Golden Palms Hotel & Spa",
  location: "Patparganj, Delhi",
  period: "March 2026",
  headlineTiles: [
    { value: "92%", countTarget: 92, suffix: "%", label: "Landfill diversion", sub: "4,083 of 4,438 kg" },
    { value: "3,881 kg CO2e", countTarget: 3881, suffix: " kg CO2e", label: "Emissions avoided", sub: "Composting plus recycling" },
    { value: "11 trees", countTarget: 11, suffix: " trees", label: "Saved via paper recycling", sub: "642 kg paper recovered" },
  ],
  summary:
    "Of 4,438 kg generated, 4,083 kg was diverted from landfill. Composting and recycling avoided 3,881 kg CO2e — equivalent to the annual absorption of 178 trees.",
  rawInput: [
    { label: "Total waste generated", value: "4,438 kg" },
    { label: "Biodegradable, composted via Aerobin", value: "1,944 kg" },
    { label: "Non-biodegradable, recycled", value: "2,139 kg" },
    { label: "Domestic hazardous, landfilled", value: "355 kg" },
  ],
  climateAvoided: [
    { label: "Composting 1,944 kg", value: "972 kg CO2e avoided" },
    { label: "Recycling 2,139 kg", value: "2,909 kg CO2e avoided" },
    { label: "Combined", value: "3,881 kg CO2e" },
  ],
  reportCard: [
    { label: "Total waste managed", value: "4,438 kg", highlight: false },
    { label: "Biodegradable composted", value: "1,944 kg", highlight: false },
    { label: "Non-biodegradable recycled", value: "2,139 kg", highlight: false },
    { label: "Domestic hazardous to landfill", value: "355 kg", highlight: false },
    { label: "Landfill diversion", value: "4,083 kg (92%)", highlight: true },
    { label: "GHG avoided by composting", value: "972 kg CO2e", highlight: false },
    { label: "GHG avoided by recycling", value: "2,909 kg CO2e", highlight: false },
    { label: "Total GHG avoided", value: "3,881 kg CO2e", highlight: true },
    { label: "Trees saved by paper recycling", value: "11 trees", highlight: false },
    { label: "Equivalent trees for absorbed CO2", value: "178.3 trees", highlight: true },
  ],
};

export const PARTNERS_DATA = {
  currentEngagement: {
    name: "OneStage NGO",
    role: "Consultant & Trainer, Plastic-Free Gurugram",
    highlights: [
      "470 waste worker shops engaged",
      "700 housekeeping staff trained across 25 RWAs",
      "Awareness programmes across 25 residential societies",
      "Training and activities in 4 government offices, including the Municipal Corporation of Gurugram",
      "Waste drives conducted across project sites",
    ],
  },
  ngoInstitutional: [
    { name: "Saahas", detail: "Team Lead, North India Operations (2016–2019); trainer, Project Unnati" },
    { name: "Confederation of Indian Industry (CII)", detail: "Consultant and trainer, Abul Fazal facility" },
    { name: "Naaz Foundation", detail: "Lead, Environment & Waste Management Programmes" },
    { name: "Bal Vikash Dhara", detail: "Programme Lead, Green Ambassadors" },
  ],
  corporateGovernment: [
    { name: "DLF", detail: "13 buildings, Alag Karo Har Din Teen Bin" },
    { name: "Coca-Cola", detail: "Training engagement" },
    { name: "Municipal Corporation of Delhi (MCD)", detail: "Authorised partner" },
    { name: "Municipal Corporation of Gurugram (MCG)", detail: "Training and programme engagement" },
    { name: "Reckitt Benckiser", detail: "Industrial MRF operations (IPCA)" },
    { name: "Capital Hyundai", detail: "Service operations" },
  ],
};

export interface ServiceCardData {
  id: string;
  number: number;
  title: string;
  subline: string;
  body: string;
  bullets: string[];
  sdgs: number[];
  icon: string;
  note?: string;
}

export interface ServiceSectionData {
  id: string;
  code: string;
  heading: string;
  subline: string;
  cards: ServiceCardData[];
}

export const SERVICE_SECTIONS: ServiceSectionData[] = [
  {
    id: "circular-waste",
    code: "2.1",
    heading: "Circular Waste Systems",
    subline: "From doorstep collection to final recovery — one integrated partner.",
    cards: [
      {
        id: "end-to-end-waste",
        number: 1,
        title: "End-to-End Waste Management",
        subline: "Bulk generator compliance under SWM Rules 2016.",
        body: "We manage biodegradable and non-biodegradable waste for bulk generators — residential campuses, business parks, hotels, and universities — in compliance with SWM Rules 2016.",
        bullets: [
          "Door-to-door collection and source segregation",
          "On-site wet waste processing",
          "Dry waste routed to authorised recyclers and co-processing",
          "Monthly data: diversion rate, GHG reduction, end-recycler details",
        ],
        sdgs: [11, 12, 3],
        icon: "Recycle",
      },
      {
        id: "mrf-expertise",
        number: 2,
        title: "Material Recovery Expertise",
        subline: "Hands-on MRF design, commissioning, and operations.",
        body: "Our 10,000 sq ft Noida MRF operated as a semi-automated dry-waste sorting facility and is now closed. The operational expertise remains available for design, advisory, and setup. We bring hands-on MRF design, commissioning, and operations experience — sorting dry waste into 25+ categories, baling, and dispatching to authorised recyclers and cement kilns.",
        bullets: [
          "MRF layout, workflow, and equipment planning",
          "Conveyor, baler, forklift, and weighing systems",
          "Health, safety, and worker amenity standards",
          "Advisory for new MRF setups and existing facility upgrades",
        ],
        sdgs: [12, 8, 11],
        icon: "Factory",
      },
      {
        id: "composting",
        number: 3,
        title: "Composting & Organic Waste",
        subline: "Decentralised wet waste processing on-site.",
        body: "Decentralised wet waste processing units set up on-site — converting food and garden waste into compost or organic manure.",
        bullets: [
          "On-site composting infrastructure (Aerobin and aerobic tank models)",
          "EcoPulse composting design",
          "Reduced landfill burden and transport cost",
          "High-quality compost output for landscaping",
        ],
        sdgs: [12, 13, 15],
        icon: "Sprout",
      },
      {
        id: "epr",
        number: 4,
        title: "Extended Producer Responsibility (EPR)",
        subline: "Inclusive reverse collection and compliance.",
        body: "We help national and multinational companies meet EPR obligations through inclusive collection systems that integrate consumers and the informal sector.",
        bullets: [
          "Reverse collection mechanism design",
          "Formal collaboration with authorised recyclers",
          "Data capture and detailed compliance reporting",
          "Non-recyclable disposal to reduce landfill load",
        ],
        sdgs: [12, 11, 17],
        icon: "Repeat",
      },
    ],
  },
  {
    id: "carbon-climate",
    code: "2.2",
    heading: "Carbon Footprint & Neutralisation",
    subline: "Measure what you emit. Neutralise what you cannot reduce. Verify both.",
    cards: [
      {
        id: "carbon-audit",
        number: 5,
        title: "Carbon Footprint Audit",
        subline: "TERI-guided Scope 1, 2, 3 measurement.",
        body: "TERI-guided methodology (Scope 1, 2, 3) for calculating individual and organisational carbon footprints.",
        bullets: [
          "Transportation, energy, waste, water, and food emissions",
          "ARAI, CPCB, and IPCC emission factors",
          "Individual footprints typically 2.0–3.5 tCO2e per year",
          "Reduction recommendations included",
        ],
        sdgs: [13, 12, 17],
        icon: "Gauge",
      },
      {
        id: "10x-neutralisation",
        number: 6,
        title: "10x Neutralisation Strategy",
        subline: "Up to 10x offset potential per hectare and per rupee.",
        body: "A research-backed afforestation model delivering up to 10 times the offset potential of conventional plantation per hectare and per rupee.",
        bullets: [
          "High-sequestering species with medicinal and cosmetic value",
          "Five-pool biomass accounting (above-ground, below-ground, litter, dead wood, soil organic carbon)",
          "Urban and peri-urban city forest placement",
          "Biannual offset certificates, annually verified",
        ],
        sdgs: [13, 15, 11, 5, 8],
        icon: "Trees",
      },
      {
        id: "monthly-reporting",
        number: 7,
        title: "Monthly Impact & GHG Reporting",
        subline: "Quantified, verifiable, ESG-ready records.",
        body: "Every waste client receives a monthly climate report — quantified, verifiable, and formatted for ESG disclosure.",
        bullets: [
          "Landfill diversion in kg and percentage",
          "GHG avoided through composting and recycling",
          "Trees saved via paper recovery",
          "End-recycler trail and compliant disposal evidence",
        ],
        sdgs: [12, 13, 15],
        icon: "FileSpreadsheet",
      },
    ],
  },
  {
    id: "training-education",
    code: "2.3",
    heading: "Workforce, Schools & Universities",
    subline: "Systems fail without people. We train the workforce and the community that run them.",
    cards: [
      {
        id: "worker-training",
        number: 8,
        title: "Waste Worker & Housekeeping Training",
        subline: "Safety, machinery, and worker formalisation.",
        body: "Hands-on training for waste workers, housekeeping staff, and aggregators on safety, segregation, machinery, and value-added product creation.",
        bullets: [
          "4,000+ individuals trained to date",
          "700 housekeeping staff trained across 25 RWAs (Plastic-Free Gurugram)",
          "470 waste worker shops engaged",
          "Machinery operations: shredders, granulators, extruders",
          "Worker formalisation and ID card facilitation",
        ],
        sdgs: [8, 4, 5, 3],
        icon: "HardHat",
      },
      {
        id: "awareness-iec",
        number: 9,
        title: "Awareness & Behaviour Change",
        subline: "IEC-led community and institutional campaigns.",
        body: "IEC-led campaigns for RWAs, corporate offices, schools, and government bodies — driving segregation and single-use plastic elimination.",
        bullets: [
          "Banners, posters, bin instructions",
          "Door-to-door engagement",
          "25 RWAs covered under Plastic-Free Gurugram",
          "4 government offices trained, including Municipal Corporation of Gurugram",
          "DLF, CII, Coca-Cola partnerships",
        ],
        sdgs: [4, 12, 11, 17],
        icon: "Megaphone",
      },
      {
        id: "green-ambassadors",
        number: 10,
        title: "Green Ambassadors Programme (Schools)",
        subline: "Grades 7–10 student-led climate action.",
        body: "A student-led climate action, ecosystem restoration, and waste management programme for grades 7–10. Implemented with Bal Vikash Dhara; designed and led by Md Shahnawaz.",
        bullets: [
          "Permanent student-led Green Ambassadors Club in each school",
          "Students work as young environmental scientists in their own lab",
          "Live experiments: 21-day butterfly life cycle, 22-day transparent composting chamber, landfill-effect chamber",
          "Native plantation, seed dispersal, waste audits, water and air quality monitoring",
          "Senior-junior mentoring for year-on-year continuity",
          "4–5 months per school; scalable multi-school, multi-year model",
        ],
        sdgs: [4, 13, 15, 6, 11, 12, 17],
        icon: "GraduationCap",
      },
      {
        id: "academic-leadership",
        number: 11,
        title: "Academic & Environmental Leadership (Universities)",
        subline: "Curriculum-based learning and field practice.",
        body: "Curriculum-based environmental leadership programmes for schools and universities — classroom learning, field practice, and student research.",
        bullets: [
          "Grades 8–12 and higher secondary, one academic year",
          "Waste audits, water testing, plantation drives",
          "Leadership workshops and community outreach",
          "Faculty-mentored research projects",
          "Designed with Jamia Millia Islamia and TERI-SAS guidance",
        ],
        sdgs: [4, 17, 11, 13, 15],
        icon: "BookOpen",
      },
    ],
  },
  {
    id: "advisory-innovation",
    code: "2.4",
    heading: "Advisory, Audit & Field Innovation",
    subline: "Tools and models designed with the people who use them.",
    cards: [
      {
        id: "waste-audits",
        number: 12,
        title: "Waste Audits",
        subline: "10+ years of structured field audits.",
        body: "A structured audit of waste quantity, category (per MSW Rules 2016), and type — for commercial and residential sites. 10+ years of field experience.",
        bullets: [
          "Baseline, progress, and annual audits",
          "Segregation level and per-head generation",
          "Diversion rate and decarbonisation measurement",
          "Roadmap for compliant disposal and certification",
        ],
        sdgs: [12, 11, 13],
        icon: "ClipboardCheck",
      },
      {
        id: "consultation",
        number: 13,
        title: "Consultation & Program Design",
        subline: "End-to-end advisory on the Indian waste sector.",
        body: "End-to-end advisory on the Indian waste sector — regulatory framework, circular economy, resource recovery, and reverse logistics.",
        bullets: [
          "Waste management solution design (4R principle)",
          "Compliance mapping to SWM and Plastic Rules",
          "Circular economy and SDG alignment",
          "One-stop advisory for bulk waste generators",
        ],
        sdgs: [17, 12, 11],
        icon: "Compass",
      },
      {
        id: "litpik",
        number: 14,
        title: "Litpik Collection Tool",
        subline: "Stainless steel ergonomic picking tool (1 kg, 5.5 ft).",
        body: "A stainless steel ergonomic picking tool (1 kg, 5.5 ft) designed for waste pickers — reducing physical strain and hazard exposure.",
        bullets: [
          "Extended handle with gripping mechanism",
          "Faster, safer dry waste collection",
          "250 tools distributed with Saahas support",
          "Reduced direct contact with hazardous material",
        ],
        sdgs: [8, 3, 5, 11],
        icon: "Wrench",
      },
      {
        id: "upcycled-products",
        number: 15,
        title: "Upcycled Products",
        subline: "Proving that reuse comes before recycling.",
        body: "Products made almost entirely from waste — glass bottles, stones, flowers, and artificial jewellery — proving that reuse comes before recycling.",
        bullets: [
          "Waste-to-lamp and decorative products",
          "Demonstrates the 4R hierarchy in practice",
          "Custom upcycled collections for events and offices",
        ],
        sdgs: [12, 8, 13],
        icon: "Sparkles",
      },
    ],
  },
];

export const ABOUT_JOURNEY = [
  {
    period: "Present",
    role: "Founder and CEO, Waste Recyclist; Consultant, OneStage (Plastic-Free Gurugram)",
  },
  {
    period: "Present",
    role: "Lead, Environment and Waste Management, Naaz Foundation",
  },
  {
    period: "2016–2019",
    role: "Team Lead, North India Operations, Saahas",
  },
  {
    period: "2013–2016",
    role: "Project Manager, Indian Pollution Control Association",
  },
  {
    period: "2010–2011",
    role: "Service Executive, Capital Hyundai",
  },
  {
    period: "Earlier",
    role: "Lecturer, Chachan Educational and Welfare Society",
  },
];

export const ABOUT_CREDENTIALS = [
  "TERI School of Advanced Studies — research guidance and methodology approval",
  "GHG Protocol — carbon accounting alignment",
  "SWM Rules 2016 and Plastic Waste Management Rules 2016 — compliance",
  "Authorised by Municipal Corporation of Delhi",
  "ISO-aligned health and safety practices at MRF operations",
];

export const CARBON_MECHANISMS = [
  {
    code: "Mechanism 1",
    title: "High-sequestering species selection",
    body: "Selected species with 3–5x the above-ground biomass accumulation of typical plantation species, plus deep root systems for below-ground carbon and soil organic carbon enhancement. Additional medicinal and cosmetic value generates income alongside carbon.",
  },
  {
    code: "Mechanism 2",
    title: "Integrated waste-to-carbon interventions",
    body: "Waste, water, and food emissions are reduced before plantation offset is applied. The plantation neutralises only the residual, so fewer trees are needed per tonne of net emissions.",
  },
  {
    code: "Mechanism 3",
    title: "Five-pool biomass accounting",
    body: "Above-ground biomass, below-ground biomass, litter, dead wood, and soil organic carbon — all counted per IPCC Good Practice Guidance. Most programmes count above-ground biomass alone.",
  },
  {
    code: "Mechanism 4",
    title: "Urban and peri-urban placement",
    body: "City forests and peri-urban plantations deliver year-round growth, urban heat island reduction, PM2.5 co-benefits, and biodiversity habitat — with no land acquisition required.",
  },
];

export const CARBON_FACTORS = [
  {
    factor: "Factor 1",
    title: "Species sequestration rate",
    conventional: "15 kg CO2 per tree per year",
    programme: "60–75 kg CO2 per tree per year",
    multiplier: "4–5x",
  },
  {
    factor: "Factor 2",
    title: "Carbon pools counted",
    conventional: "Above-ground only",
    programme: "All five pools",
    multiplier: "1.5–2x",
  },
  {
    factor: "Factor 3",
    title: "Emissions requiring offset",
    conventional: "Full footprint",
    programme: "Residual after waste, water, and food interventions",
    multiplier: "1.5–2x reduction",
  },
  {
    factor: "Factor 4",
    title: "Growth conditions",
    conventional: "Rural, seasonal",
    programme: "Urban, year-round",
    multiplier: "1.2–1.5x",
  },
];

export const CARBON_DELIVERABLES = [
  "Baseline carbon footprint report — individual and organisational, Scope 1, 2, 3",
  "Species selection report — chosen species with published sequestration rates",
  "Annual carbon stock measurement — five-pool, IPCC-validated",
  "Biannual offset certificates — issued to employees and the organisation",
  "Third-party verification pathway — designed for TERI-SAS review",
  "Full methodology documentation — available to auditors on request",
];

export const IMPACT_PILLARS = [
  {
    num: "Pillar 01",
    title: "Waste Composition and Volume",
    body: "Total kilograms per stream, month-on-month trend, per-head generation, segregation quality score.",
  },
  {
    num: "Pillar 02",
    title: "Landfill Diversion",
    body: "Diversion in kilograms and percentage, benchmarked against previous months and sector norms.",
  },
  {
    num: "Pillar 03",
    title: "Greenhouse Gas Avoidance",
    body: "Two lines of calculation, both grounded in US EPA emission factors: composting and recycling. Total kg CO2e avoided — the number that goes into your BRSR, GRI, or CDP disclosure.",
  },
  {
    num: "Pillar 04",
    title: "Tree and Forest Burden",
    body: "Trees saved through paper recovery, and equivalent trees needed to absorb your avoided CO2. Two numbers, side by side.",
  },
];

export const DISCLOSURE_STANDARDS = [
  { standard: "BRSR (SEBI)", detail: "Principle 6: waste generation, recovery, disposal, intensity" },
  { standard: "GRI 306", detail: "Waste disclosure standard" },
  { standard: "CDP Climate", detail: "Waste and emissions modules" },
  { standard: "GHG Protocol", detail: "Scope 3 Category 5: waste generated in operations" },
  { standard: "CSR (Schedule VII)", detail: "Monthly impact statement for annual CSR reporting" },
  { standard: "SDGs", detail: "11, 12, 13, 15 alignment block included" },
];
