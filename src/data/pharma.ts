import type {
  BusinessAreaItem,
  ContactDetails,
  Medicine,
  ProductWorldId,
  ProductWorldMeta,
} from "@/types/pharma";

export const CONTACT_DETAILS: ContactDetails = {
  companyName: "CUREALL PHARMACEUTICALS",
  tagline: "Caring Today. Curing Tomorrow. · Care • Commitment • Cure",
  officeAddressLine1: "Office No. A-303, Shelton Sapphire",
  officeAddressLine2: "Sector-15, CBD Belapur",
  cityStatePin: "Navi Mumbai - 400614, Maharashtra",
  country: "India",
  websites: ["www.cureallpharmaceuticals.com", "www.cureallpharma.com"],
  emailPlaceholder: "enquiries@cureallpharmaceuticals.com (Update official email)",
  phonePlaceholder: "+91 [Contact Number Pending Official Listing]",
  businessHours: "Monday – Saturday · 9:30 AM – 6:30 PM IST",
  mapQueryUrl:
    "https://maps.google.com/?q=Shelton+Sapphire+Sector+15+CBD+Belapur+Navi+Mumbai+400614",
};

export const PRODUCT_WORLDS: ProductWorldMeta[] = [
  {
    id: "nursery",
    name: "Child Care Nursery",
    shortLabel: "Child Care",
    subtitle: "Gentle paediatric syrups, suspensions & growth formulas",
    description:
      "Warm, child-friendly paediatric formulations engineered for accurate dosing, pleasant flavours, and dependable recovery.",
    accentHex: "#A56CFF",
    productCount: 6,
  },
  {
    id: "respiratory",
    name: "Respiratory & Airway",
    shortLabel: "Respiratory",
    subtitle: "Atmospheric relief for COPD, bronchitis & allergic airways",
    description:
      "Beta-lactamase-stable cephalosporins and dual antihistamine-leukotriene therapies supporting clear breathing.",
    accentHex: "#67C6ED",
    productCount: 3,
  },
  {
    id: "digestive",
    name: "Digestive & Supportive",
    shortLabel: "Digestive",
    subtitle: "Sustained GI protection & botanical recovery support",
    description:
      "Dual-release PPI-prokinetic capsules, WHO-GMP antidiarrheal therapy, and multi-herbal platelet support.",
    accentHex: "#9A7CFF",
    productCount: 3,
  },
  {
    id: "nutrition",
    name: "Vitamins, Bone & Nutrition",
    shortLabel: "Nutrition",
    subtitle: "Sunlit vitality, skeletal strength & hematinic care",
    description:
      "High-absorption Vitamin D3 60,000 IU softgels, bone minerals, women's hematinics, and antioxidant cartilage care.",
    accentHex: "#7BB6F4",
    productCount: 6,
  },
  {
    id: "topical",
    name: "Pain, Ortho & Topical Care",
    shortLabel: "Pain & Topical",
    subtitle: "Targeted cooling relief, selective COX-2 & anti-inflammatory care",
    description:
      "Fast-absorbing topical analgesic gel, triple-action ortho tablets, selective Etoricoxib, and corticosteroid formulations.",
    accentHex: "#8B93F7",
    productCount: 5,
  },
  {
    id: "scientific",
    name: "Systemic Anti-Infectives",
    shortLabel: "Anti-Infectives",
    subtitle: "Next-generation dual-release antibiotics & penem therapy",
    description:
      "DCGI-approved dual-release combinations, probiotic-fortified clavulanate therapy, and oral Faropenem.",
    accentHex: "#67C6ED",
    productCount: 3,
  },
];

export const PRODUCT_WORLD_MAP: Record<ProductWorldId, ProductWorldMeta> =
  Object.fromEntries(
    PRODUCT_WORLDS.map((w) => [w.id, w])
  ) as Record<ProductWorldId, ProductWorldMeta>;

export const BUSINESS_AREAS: BusinessAreaItem[] = [
  {
    id: "pharmaceuticals",
    title: "PHARMACEUTICALS",
    actionLabel: "Explore pharmaceutical products",
    summary:
      "A 26-product portfolio spanning oral tablets, dispersible tablets, sustained-release capsules, syrups, dry suspensions, topical gel, and intramuscular injections.",
    highlights: [
      "Beta-lactam & penem anti-infectives (Cureprox-CV, CX-CURE CL 200, Faronee-200)",
      "Selective COX-2 & musculoskeletal care (Infacure-E, Infacure-D, Allcort-6)",
      "Gastroprotective & respiratory combinations (Pandif-DSR, LC-Cure)",
    ],
    targetHref: "/products",
  },
  {
    id: "child-maternal",
    title: "PAEDIATRIC & MATERNAL CARE",
    actionLabel: "Explore child & women-centric formulations",
    summary:
      "Palatable, sugar-free paediatric syrups and bioavailable Ferrous Ascorbate hematinics designed for gentle tolerability in children and expectant mothers.",
    highlights: [
      "Paediatric antibiotics, antipyretics & cough relief (Cureprox-100MG, Infacure-M, CureCoff)",
      "Sugar-free appetite & multivitamin tonics (Cyponest, Vitofine-Z)",
      "Maternal & women's hematinic support (Curehem-F, Curehem-XT)",
    ],
    targetHref: "/products?world=nursery",
  },
  {
    id: "nutraceuticals",
    title: "NUTRACEUTICALS & BONE HEALTH",
    actionLabel: "Explore nutritional & cartilage solutions",
    summary:
      "Evidence-backed formulations addressing Vitamin D3 deficiency, osteoporosis, joint cartilage preservation, and reproductive antioxidant support.",
    highlights: [
      "High-potency Cholecalciferol 60,000 IU softgels (Camcure D3)",
      "7-ingredient cartilage & synovial support (Rosacure-R)",
      "Calcium, Magnesium, Zinc & D3 bone formulations (Polcure Tablets & Suspension)",
    ],
    targetHref: "/products?world=nutrition",
  },
  {
    id: "distribution",
    title: "DISTRIBUTION & TRADE REACH",
    actionLabel: "Explore stockist & institutional connect",
    summary:
      "Structured commercial presentation from CBD Belapur, Navi Mumbai with Alu-Alu moisture-barrier strips, monthly compliance packs, and clinic-ready formulations.",
    highlights: [
      "Trade-standard 10x10, 10x1x10, and 3x10 monthly compliance packs",
      "Direct stockist, distributor, and hospital procurement channels",
      "Consistent packaging designed for tropical shelf stability",
    ],
    targetHref: "/contact",
  },
  {
    id: "partnerships",
    title: "PARTNERSHIPS & INVESTOR CONNECT",
    actionLabel: "Explore business opportunities",
    summary:
      "Transparent corporate positioning enabling distributors, healthcare institutions, and prospective partners to connect directly with CureAll leadership.",
    highlights: [
      "Clear therapeutic segmentation across 6 distinct care verticals",
      "WHO-GMP & DCGI aligned product portfolio (as documented per product)",
      "Direct enquiry routing for business, product, and partnership discussions",
    ],
    targetHref: "/investors",
  },
];

export const STORY_CHAPTERS = [
  {
    step: "01",
    label: "Who We Are",
    title: "A focused pharmaceutical house built on Care, Commitment & Cure.",
    body: "Marketed from CBD Belapur, Navi Mumbai, CUREALL PHARMACEUTICALS brings together 26 targeted formulations across anti-infectives, pain & orthopaedics, paediatrics, gastroenterology, bone nutrition, and women's health.",
  },
  {
    step: "02",
    label: "What We Believe",
    title: "Every stage of life deserves formulations tailored to comfort and compliance.",
    body: "Whether it is a sugar-free paediatric syrup for a growing child, a citrate-balanced hematinic for expectant mothers, or a once-daily sustained-release capsule for acid reflux, adherence starts with thoughtful formulation.",
  },
  {
    step: "03",
    label: "What We Do",
    title: "Uniting pharmacopoeial rigor with practical clinical combinations.",
    body: "Our catalog integrates IP, BP, and USP grade ingredients, DCGI-approved dual-release tablet architecture, probiotic-protected antibiotics, and WHO-GMP certified manufacturing standards.",
  },
  {
    step: "04",
    label: "Where We're Going",
    title: "Expanding trusted healthcare access with clinicians and trade partners.",
    body: "Guided by Caring Today. Curing Tomorrow., we connect medical practitioners, pharmacies, and distribution partners with reliable therapeutic solutions across everyday and specialty care.",
  },
];

export const MISSION_PRINCIPLES = [
  {
    key: "Quality",
    title: "Quality Without Compromise",
    detail:
      "Guided by WHO-GMP manufacturing controls, moisture-protected Alu-Alu packaging, and IP/BP/USP pharmacopoeial standards.",
  },
  {
    key: "Innovation",
    title: "Thoughtful Formulation Design",
    detail:
      "Applying novel dual-release bilayer technology, sustained-release pellets, and probiotic co-formulations for better clinical outcomes.",
  },
  {
    key: "Reliability",
    title: "Consistent Clinical Trust",
    detail:
      "Formulations designed for predictable bioavailability, accurate dosing, and dependable therapeutic response.",
  },
  {
    key: "Accessibility",
    title: "Practical Everyday Care",
    detail:
      "Economical, accessible therapies and monthly compliance packs built for real-world outpatient adherence.",
  },
  {
    key: "Integrity",
    title: "Transparent Scientific Positioning",
    detail:
      "Every indication, composition, and precaution is anchored strictly in documented pharmacological evidence.",
  },
  {
    key: "Patient Focus",
    title: "Humanity in Every Dose",
    detail:
      "Child-friendly flavours, sugar-free liquid bases, and lower-GI-irritation salts centered on patient comfort.",
  },
];

export const MEDICINES: Medicine[] = [
  {
    slug: "allcort-6",
    brandName: "Allcort-6™",
    composition: "Deflazacort 6 mg Tablets",
    strength: "6 mg",
    productCode: "CA-ALLCORT6",
    packSize: "10 x 10 Tablets",
    worldId: "topical",
    therapeuticCategory: "Corticosteroids & Anti-Inflammatory",
    dosageForm: "Tablet",
    rxStatus: "Rx Only",
    tagline: "Versatile Steroid with Comfort of Full-Time Coverage",
    summary:
      "Glucocorticoid anti-inflammatory and immunosuppressant tablet offering greater anti-inflammatory potency than prednisolone with lower gastric irritation.",
    keyIngredients: ["Deflazacort 6 mg"],
    indications: [
      "Dermatitis & Skin Allergies",
      "Bronchial Asthma",
      "COPD & Allied Conditions",
      "Rheumatoid Arthritis",
      "Nephrotic Syndrome",
      "Ulcerative Colitis",
      "Severe Allergic Reactions",
    ],
    mechanismOfAction:
      "Inhibits the release of chemical mediators involved in immune and inflammatory responses, delivering potent glucocorticoid action with a favorable metabolic and GI safety profile.",
    dosingSummary:
      "Adults: 6–90 mg/day in divided doses. Children: 0.25–1 mg/kg/day in divided doses, or as directed by the Physician.",
    storage: "Store in a cool, dry place below 25°C. Protect from light and moisture.",
    keyHighlights: [
      "Better safety profile than conventional steroids",
      "Minimal effect on growth in children",
      "Lower incidence of gastric irritation & ulcers",
      "Better patient compliance",
    ],
    contraindications: [
      "Systemic fungal infections or active untreated infections",
      "Known hypersensitivity to deflazacort or excipients",
      "Avoid abrupt withdrawal after prolonged therapy",
    ],
    imageUrl: "/images/products/allcort-6.png",
    imageAlt: "Deflazacort formulation official CureAll product image for Allcort-6",
  },
  {
    slug: "curehem-f",
    brandName: "Curehem-F",
    composition:
      "Ferrous Ascorbate (eq. Elemental Iron 30 mg), Folic Acid 1.5 mg, Zinc Sulphate Monohydrate (eq. Elemental Zinc 7.5 mg) & Cyanocobalamin 15 mcg",
    strength: "30 mg / 1.5 mg / 7.5 mg / 15 mcg",
    productCode: "CA-CUREHEMF",
    packSize: "10 x 1 x 10 Tablets",
    worldId: "nutrition",
    therapeuticCategory: "Hematinic & Maternal Nutrition",
    dosageForm: "Tablet",
    rxStatus: "Rx Only",
    tagline: "Complete Hematinic Care for Healthy Women, Healthy Generations",
    summary:
      "Four-nutrient hematinic formula combining highly bioavailable Ferrous Ascorbate, Folic Acid, Zinc, and Vitamin B12 for every stage of womanhood.",
    keyIngredients: [
      "Ferrous Ascorbate IP (eq. to Elemental Iron 30 mg)",
      "Folic Acid IP 1.5 mg",
      "Zinc Sulphate Monohydrate IP (eq. to Elemental Zinc 7.5 mg)",
      "Cyanocobalamin IP (Vitamin B12) 15 mcg",
    ],
    indications: [
      "Pregnancy & Lactation",
      "Menorrhagia & Irregular Periods",
      "Iron Deficiency Anemia",
      "Postpartum Recovery",
      "Pre & Post Surgical Care",
      "General Weakness, Fatigue & Convalescence",
    ],
    mechanismOfAction:
      "Ferrous Ascorbate ensures superior iron absorption with minimal gastric irritation, while Folic Acid and Vitamin B12 support DNA synthesis, hemoglobin production, and RBC maturation alongside Zinc for immunity.",
    dosingSummary: "1 tablet once daily or as directed by the Physician.",
    storage: "Store in a cool, dry & dark place below 25°C.",
    keyHighlights: [
      "Higher iron absorption with reduced GI irritation",
      "Supports healthy fetal development and prevents neural tube defects",
      "Restores hemoglobin and red blood cell production",
    ],
    contraindications: [
      "Hemochromatosis or iron overload syndromes",
      "Known hypersensitivity to any component",
    ],
    imageUrl: "/images/products/curehem-f.png",
    imageAlt: "Ferrous Ascorbate and Folic Acid tablets official CureAll product image for Curehem-F",
  },
  {
    slug: "cureprox-200dt",
    brandName: "Cureprox-200DT",
    composition: "Cefpodoxime Proxetil 200 mg Dispersible Tablets",
    strength: "200 mg",
    productCode: "CA-CPROX200",
    packSize: "10 x 10 Tablets",
    worldId: "respiratory",
    therapeuticCategory: "Respiratory & Anti-Infective Care",
    dosageForm: "Dispersible Tablet",
    rxStatus: "Rx Only",
    tagline: "Complete Cure to ESBL-Mediated Resistant Infections",
    summary:
      "Third-generation oral cephalosporin dispersible tablet stable against plasmid-mediated beta-lactamases for respiratory, COPD, bronchitis, ENT, and urinary infections.",
    keyIngredients: ["Cefpodoxime Proxetil IP eq. to Cefpodoxime 200 mg"],
    indications: [
      "Respiratory Tract Infections (COPD & Bronchitis)",
      "ENT Infections",
      "Urinary Tract Infections",
      "Skin & Soft Tissue Infections",
      "Bone & Joint Infections",
      "Gynecological Infections",
    ],
    mechanismOfAction:
      "Inhibits bacterial cell-wall synthesis by binding penicillin-binding proteins (PBPs); demonstrates high stability against commonly found plasmid-mediated beta-lactamases across Gram-positive and Gram-negative pathogens.",
    dosingSummary:
      "Disperse tablet in a small volume of water prior to administration, or take as directed by the Physician.",
    storage: "Store in a cool, dry place protected from moisture and light.",
    keyHighlights: [
      "Highly effective against ESBL-producing & resistant pathogens",
      "Rapid onset with dispersible convenience and high bioavailability",
      "Helps preserve normal gut flora",
    ],
    contraindications: [
      "Known hypersensitivity to cephalosporins or beta-lactam antibiotics",
    ],
    imageUrl: "/images/products/cureprox-200dt.png",
    imageAlt: "Cefpodoxime 200 mg tablets official CureAll product image for Cureprox-200DT",
  },
  {
    slug: "cureprox-100mg",
    brandName: "Cureprox-100MG Dry Syrup",
    composition: "Cefpodoxime Proxetil 100 mg Powder for Oral Suspension IP",
    strength: "100 mg / 5 mL",
    productCode: "CA-CPROX100DS",
    packSize: "18 gm / 30 mL Bottle",
    worldId: "nursery",
    therapeuticCategory: "Paediatric Care",
    dosageForm: "Oral Suspension",
    rxStatus: "Rx Only",
    tagline: "Broad Spectrum Antibacterial for Little Ones",
    summary:
      "Paediatric third-generation oral cephalosporin dry syrup offering pleasant taste, easy reconstitution, and reliable oral bioavailability.",
    keyIngredients: ["Cefpodoxime Proxetil 100 mg / 5 mL (reconstituted)"],
    indications: [
      "Paediatric Respiratory Tract Infections",
      "ENT Infections",
      "Urinary Tract Infections",
      "Gastrointestinal Infections",
      "Skin & Soft Tissue Infections",
      "Bone & Joint Infections",
    ],
    mechanismOfAction:
      "Bactericidal third-generation oral cephalosporin disrupting bacterial cell-wall synthesis with strong activity against common Gram-positive and Gram-negative paediatric pathogens.",
    dosingSummary:
      "Reconstitute dry powder cleanly with sterile/boiled-and-cooled water up to mark. Dose by body weight as directed by the Physician.",
    storage:
      "Store dry powder below 25°C. After reconstitution, keep refrigerated and use within the directed window.",
    keyHighlights: [
      "Pleasant taste and easy reconstitution for high paediatric compliance",
      "Well tolerated with strong safety profile",
      "Broad-spectrum efficacy in common childhood infections",
    ],
    contraindications: [
      "Known allergy to cephalosporin or penicillin-class antibiotics",
    ],
    imageUrl: "/images/products/cureprox-100mg.png",
    imageAlt: "Cefpodoxime Proxetil 100 mg dry syrup official CureAll product image for Cureprox-100MG",
  },
  {
    slug: "cureprox-cv",
    brandName: "Cureprox-CV",
    composition: "Cefpodoxime 200 mg + Clavulanic Acid 125 mg Tablets",
    strength: "200 mg + 125 mg",
    productCode: "CA-CPROXCV",
    packSize: "10 x 1 x 10 Tablets",
    worldId: "respiratory",
    therapeuticCategory: "Respiratory & Anti-Infective Care",
    dosageForm: "Tablet",
    rxStatus: "Rx Only",
    tagline: "Synergistic Action Against ESBL-Mediated Resistant Infections",
    summary:
      "Potent combination of Cefpodoxime 200 mg and beta-lactamase inhibitor Clavulanic Acid 125 mg for stubborn respiratory, COPD, bronchitis, urinary, and systemic infections.",
    keyIngredients: [
      "Cefpodoxime Proxetil IP eq. to Cefpodoxime 200 mg",
      "Clavulanic Acid IP eq. to Clavulanic Acid 125 mg",
    ],
    indications: [
      "ESBL-Mediated Resistant Respiratory Tract Infections",
      "Acute Exacerbation of COPD & Bronchitis",
      "ENT Infections",
      "Urinary Tract Infections",
      "Skin & Soft Tissue Infections",
      "Bone, Joint & Gynecological Infections",
    ],
    mechanismOfAction:
      "Clavulanic Acid irreversibly inhibits plasmid- and chromosome-mediated beta-lactamases, shielding Cefpodoxime from enzymatic degradation and restoring bactericidal efficacy.",
    dosingSummary: "1 tablet twice daily or as directed by the Physician.",
    storage: "Store in a cool, dry & dark place. Protect from moisture.",
    keyHighlights: [
      "Synergistic action against beta-lactamase-producing bacteria",
      "Excellent respiratory tissue penetration",
      "Restores normal gut flora and prevents dysbiosis",
    ],
    contraindications: [
      "Hypersensitivity to cephalosporins, penicillins, or clavulanate",
      "History of clavulanate-associated cholestatic jaundice",
    ],
    imageUrl: "/images/products/cureprox-cv.png",
    imageAlt: "Cefpodoxime Proxetil and Potassium Clavulanate tablets official CureAll product image for Cureprox-CV",
  },
  {
    slug: "camcure-d3",
    brandName: "Camcure D3",
    composition: "Cholecalciferol 60,000 IU Softgel Capsules",
    strength: "60,000 IU",
    productCode: "CA-CAMCURED3",
    packSize: "1 x 4 Softgel Capsules",
    worldId: "nutrition",
    therapeuticCategory: "Vitamins & Bone Health",
    dosageForm: "Softgel Capsule",
    rxStatus: "Rx Only",
    tagline: "Support Your Patients. Strengthen Their Bones. Boost Immunity.",
    summary:
      "WHO-GMP certified high-potency Vitamin D3 (Cholecalciferol 60,000 IU) softgel capsules formulated for superior lipid-based absorption to correct deficiency and maintain bone health.",
    keyIngredients: ["Cholecalciferol (Vitamin D3) 60,000 IU"],
    indications: [
      "Vitamin D3 Deficiency (<30 ng/mL serum 25(OH)D)",
      "Osteoporosis & Bone Pain",
      "Postmenopausal & Elderly Bone Support",
      "Pregnancy & Lactation Supplementation (as advised)",
      "Weakened Immunity & Fatigue",
    ],
    mechanismOfAction:
      "Converts via hepatic and renal hydroxylation to active calcitriol, enhancing intestinal calcium and phosphorus absorption, bone mineralization, and immune regulation.",
    dosingSummary:
      "Typically 1 softgel capsule weekly for 8–12 weeks or as directed by the Healthcare Professional.",
    storage: "Store in a cool, dry place below 25°C away from direct sunlight.",
    keyHighlights: [
      "Lipid-matrix softgel formulation for better absorption",
      "Supports skeletal strength, muscle tone, and immune defense",
      "WHO-GMP certified quality",
    ],
    contraindications: [
      "Hypercalcemia or hypervitaminosis D",
      "Malabsorption or severe renal osteodystrophy without monitoring",
    ],
    imageUrl: "/images/products/camcure-d3.png",
    imageAlt: "Vitamin D3 60000 IU Cholecalciferol official CureAll product image for Camcure D3",
  },
  {
    slug: "cyponest",
    brandName: "Cyponest Syrup",
    composition:
      "Cyproheptadine Hydrochloride (Anhydrous) IP 2 mg + Tricholine Citrate (65%) 275 mg / 5 mL Syrup",
    strength: "2 mg + 275 mg / 5 mL",
    productCode: "CA-CYPONEST",
    packSize: "200 mL Bottle (Sugar Free)",
    worldId: "nursery",
    therapeuticCategory: "Paediatric Care",
    dosageForm: "Oral Syrup",
    rxStatus: "Rx Only",
    tagline: "Gentle Relief, Better Growth — Sugar-Free Appetite Formula",
    summary:
      "Well-tolerated sugar-free appetite stimulant and digestive tonic combining Cyproheptadine HCl and Tricholine Citrate for children and underweight patients.",
    keyIngredients: [
      "Cyproheptadine HCl (Anhydrous) IP 2 mg / 5 mL",
      "Tricholine Citrate (65%) 275 mg / 5 mL",
    ],
    indications: [
      "Poor Appetite & Anorexia",
      "Failure to Thrive",
      "Underweight Children",
      "Convalescence (Post-Illness Recovery)",
      "Nutritional Deficiencies & General Debility",
    ],
    mechanismOfAction:
      "Cyproheptadine modulates hypothalamic serotonergic pathways to stimulate appetite, while Tricholine Citrate supports hepatic lipid metabolism, digestion, and nutrient assimilation.",
    dosingSummary:
      "Typically 2.5–5 mL, 2–3 times daily, or as directed by the Physician.",
    storage: "Store in a cool, dry & dark place. Shake well before use.",
    keyHighlights: [
      "Sugar-free formulation suitable for paediatric use",
      "Stimulates appetite and supports healthy weight gain",
      "Aids digestion and nutrient absorption",
    ],
    contraindications: [
      "Narrow-angle glaucoma, urinary retention, or acute asthma attack",
      "Neonates or premature infants; use caution with sedatives",
    ],
    imageUrl: "/images/products/cyponest.png",
    imageAlt: "Cyproheptadine and Tricholine Citrate syrup official CureAll product image for Cyponest",
  },
  {
    slug: "cx-cure-cl-200",
    brandName: "CX-CURE CL 200",
    composition:
      "Cefixime 200 mg + Cloxacillin ER 500 mg + Lactic Acid Bacillus 90 million Spores Tablets",
    strength: "200 mg + 500 mg + 90M Spores",
    productCode: "CA-CXCURECL200",
    packSize: "10 x 10 Tablets",
    worldId: "scientific",
    therapeuticCategory: "Systemic Anti-Infectives",
    dosageForm: "Tablet",
    rxStatus: "Rx Only",
    tagline: "DCGI Approved Novel Dual Release Technology",
    summary:
      "DCGI-approved dual-release antibacterial combining immediate-release Cefixime with extended-release Cloxacillin and 90 million Lactic Acid Bacillus spores.",
    keyIngredients: [
      "Cefixime 200 mg (Immediate Release)",
      "Cloxacillin 500 mg (Extended Release)",
      "Lactic Acid Bacillus 90 million Spores",
    ],
    indications: [
      "Respiratory Tract Infections",
      "Throat & Tonsillitis",
      "Skin & Soft Tissue Infections (including S. aureus)",
      "Urinary Tract Infections",
      "Ear Infections",
    ],
    mechanismOfAction:
      "Immediate-release Cefixime delivers rapid bactericidal plasma levels against Gram-negative/respiratory pathogens while extended-release Cloxacillin targets beta-lactamase-producing staphylococci; Lactic Acid Bacillus protects gut flora.",
    dosingSummary: "As directed by the Physician. Swallow tablet whole.",
    storage: "Store in a cool, dry place below 25°C.",
    keyHighlights: [
      "DCGI approved novel dual-release bilayer architecture",
      "Effective in mild-to-severe skin and respiratory infections",
      "Restores & maintains healthy intestinal flora",
    ],
    contraindications: [
      "Known hypersensitivity to penicillins or cephalosporins",
    ],
    imageUrl: "/images/products/cx-cure-cl-200.png",
    imageAlt: "Cefixime 200 mg tablets official CureAll product image for CX-CURE CL 200",
  },
  {
    slug: "cx-clav-625",
    brandName: "CX Clav-625",
    composition:
      "Amoxycillin 500 mg + Clavulanic Acid 125 mg + Lactic Acid Bacillus 60 million Spores Tablets",
    strength: "500 mg + 125 mg + 60M Spores",
    productCode: "CA-CXCLAV625",
    packSize: "10 x 10 Tablets",
    worldId: "scientific",
    therapeuticCategory: "Systemic Anti-Infectives",
    dosageForm: "Tablet",
    rxStatus: "Rx Only",
    tagline: "Powerful Combination. Complete Cure. Better Outcomes.",
    summary:
      "Trusted Amoxycillin-Clavulanate 625 mg therapy fortified with 60 million Lactic Acid Bacillus spores to preserve GI balance during broad-spectrum infection treatment.",
    keyIngredients: [
      "Amoxycillin 500 mg",
      "Clavulanic Acid 125 mg",
      "Lactic Acid Bacillus 60 million Spores",
    ],
    indications: [
      "Respiratory Tract Infections",
      "ENT Infections",
      "Urinary Tract Infections",
      "Skin & Soft Tissue Infections",
      "Bone & Joint Infections",
      "Gynecological Infections (Septic Abortion, Sepsis)",
    ],
    mechanismOfAction:
      "Amoxycillin inhibits bacterial cell-wall mucopeptide synthesis while Clavulanic Acid neutralizes beta-lactamase enzymes; Lactic Acid Bacillus counteracts dysbiosis.",
    dosingSummary: "1 tablet twice daily or as directed by the Physician.",
    storage: "Store in a cool, dry place protected from moisture.",
    keyHighlights: [
      "Broad-spectrum Gram-positive and Gram-negative coverage",
      "Added probiotic spores reduce antibiotic-associated diarrhea",
      "Better GI tolerability and patient compliance",
    ],
    contraindications: [
      "Penicillin allergy or history of amoxycillin-clavulanate hepatic dysfunction",
    ],
    imageUrl: "/images/products/cx-clav-625.png",
    imageAlt: "Amoxycillin and Potassium Clavulanate 625 mg tablets official CureAll product image for CX Clav-625",
  },
  {
    slug: "curipaa-syrup",
    brandName: "Curipaa™ Syrup",
    composition:
      "Carica Papaya Leaf 350 mg + Tinospora (Guduchi) 150 mg + Wheat Germ Oil 40 mg + Swertia Chirata 125 mg",
    strength: "350 mg / 150 mg / 40 mg / 125 mg",
    productCode: "CA-CURIPAA",
    packSize: "200 mL Bottle (Pineapple Flavour)",
    worldId: "digestive",
    therapeuticCategory: "Botanical & Supportive Care",
    dosageForm: "Oral Syrup",
    rxStatus: "Rx Only",
    tagline: "In Thrombocytopenia Due to Dengue — Saving Precious Lives",
    summary:
      "Multi-herbal supportive syrup combining standardized Carica Papaya Leaf extract, Guduchi, Wheat Germ Oil, and Swertia Chirata to support platelet count and immunity in viral fevers.",
    keyIngredients: [
      "Carica Papaya Leaf Extract 350 mg",
      "Tinospora cordifolia (Guduchi) 150 mg",
      "Wheat Germ Oil 40 mg",
      "Swertia Chirata 125 mg",
    ],
    indications: [
      "Dengue Fever & Thrombocytopenia",
      "Low Platelet Count",
      "Viral Fevers & Chikungunya",
      "Influenza",
      "Tonsillitis, Cough, Cold & Hoarseness of Voice",
      "Recurrent Infections & General Weakness",
    ],
    mechanismOfAction:
      "Carica Papaya Leaf supports megakaryocytic thrombopoiesis and stabilizes platelet membranes; Tinospora and Swertia Chirata modulate innate immune recovery while selenium-rich Wheat Germ Oil provides antioxidant protection.",
    dosingSummary:
      "10–20 mL (2–4 teaspoonfuls) two to three times daily, or as directed by the Physician. (Also available in Curipaa™ Tablet.)",
    storage: "Store in a cool, dry & dark place. Protect from direct sunlight.",
    keyHighlights: [
      "100% natural multi-herbal supportive formula",
      "Supports platelet production and prevents peripheral destruction",
      "Well tolerated with no known drug interactions",
    ],
    contraindications: [
      "Known hypersensitivity to any botanical extract in the formulation",
      "Does not replace hospital fluid resuscitation in severe dengue",
    ],
    imageUrl: "/images/products/curipaa-syrup.png",
    imageAlt: "Carica Papaya botanical official CureAll product image for Curipaa Syrup",
  },
  {
    slug: "curehem-xt",
    brandName: "Curehem-XT",
    composition: "Ferrous Ascorbate & Folic Acid Paediatric Suspension",
    strength: "Paediatric Oral Suspension",
    productCode: "CA-CUREHEMXT",
    packSize: "200 mL Bottle",
    worldId: "nursery",
    therapeuticCategory: "Paediatric Care",
    dosageForm: "Oral Suspension",
    rxStatus: "Rx Only",
    tagline: "The Complete Hematinic for Growing Children",
    summary:
      "Palatable paediatric iron and folic acid suspension delivering high-absorption Ferrous Ascorbate (2.8–3.7x better absorption than ferrous sulphate) with minimal GI distress.",
    keyIngredients: ["Ferrous Ascorbate", "Folic Acid"],
    indications: [
      "Paediatric Iron Deficiency Anemia",
      "Poor Appetite & Growth",
      "Convalescence",
      "Increased Iron Requirement (Prematurity, Low Birth Weight)",
      "Nutritional Anemia",
    ],
    mechanismOfAction:
      "Chelated Ferrous Ascorbate keeps iron soluble across intestinal pH without forming insoluble precipitates, improving bioavailability and hemoglobin synthesis while Folic Acid prevents megaloblastic anemia.",
    dosingSummary: "Once daily or weight-based dosing as directed by the Physician.",
    storage: "Store in a cool, dry place. Shake well before use.",
    keyHighlights: [
      "Superior elemental iron absorption vs. ferrous sulphate",
      "Significantly less nausea, vomiting, and constipation",
      "Child-friendly taste encouraging full-course compliance",
    ],
    contraindications: [
      "Non-iron-deficiency anemias or iron overload disorders",
    ],
    imageUrl: "/images/products/curehem-xt.png",
    imageAlt: "Ferrous Ascorbate and Folic Acid official CureAll product image for Curehem-XT",
  },
  {
    slug: "curecoff-cold",
    brandName: "CureCoff COLD Syrup",
    composition:
      "Paracetamol + Phenylephrine Hydrochloride + Chlorpheniramine Maleate + Dextromethorphan Hydrobromide Syrup",
    strength: "Multi-Symptom Paediatric Syrup",
    productCode: "CA-CURECOFF",
    packSize: "60 mL Bottle",
    worldId: "nursery",
    therapeuticCategory: "Paediatric Care",
    dosageForm: "Oral Syrup",
    rxStatus: "OTC",
    tagline: "Relieves Cough & Cold... Restores Comfort & Playfulness",
    summary:
      "Balanced paediatric cough and cold syrup offering four-symptom relief across dry/productive cough, nasal congestion, rhinorrhea, sneezing, and fever.",
    keyIngredients: [
      "Paracetamol",
      "Phenylephrine Hydrochloride",
      "Chlorpheniramine Maleate",
      "Dextromethorphan Hydrobromide",
    ],
    indications: [
      "Common Cold & Flu",
      "Blocked / Runny Nose",
      "Dry & Productive Cough",
      "Sneezing & Allergic Rhinitis",
      "Fever Associated with Cold",
    ],
    mechanismOfAction:
      "Dextromethorphan suppresses the cough reflex, Phenylephrine decongests nasal mucosa, Chlorpheniramine blocks histamine-driven sneezing/rhinorrhea, and Paracetamol reduces fever and aches.",
    dosingSummary:
      "Children (2–6 yrs): 2.5 mL, 2–3 times daily. Children (6–12 yrs): 5 mL, 2–3 times daily, or as directed by the Physician.",
    storage: "Store below 25°C away from direct light. Keep out of reach of children.",
    keyHighlights: [
      "Clinically supported relief of paediatric cough and nasal congestion",
      "Palatable taste for easy acceptance in children",
      "Promotes restful sleep during recovery",
    ],
    contraindications: [
      "Children under 2 years unless specifically prescribed",
      "Concomitant MAO inhibitor therapy or severe hypertension",
    ],
    imageUrl: "/images/products/curecoff-cold.png",
    imageAlt: "Paediatric cough and cold syrup official CureAll product image for CureCoff COLD",
  },
  {
    slug: "infacure-m",
    brandName: "Infacure-M Syrup",
    composition: "Paracetamol 125 mg + Mefenamic Acid 50 mg / 5 mL Suspension",
    strength: "125 mg + 50 mg / 5 mL",
    productCode: "CA-INFACUREM",
    packSize: "60 mL Bottle (Orange Flavour)",
    worldId: "nursery",
    therapeuticCategory: "Paediatric Care",
    dosageForm: "Oral Suspension",
    rxStatus: "Rx Only",
    tagline: "Dual-Action Analgesic-Antipyretic Care for Happy Kids",
    summary:
      "Orange-flavoured paediatric suspension uniting fast central Paracetamol action with sustained peripheral prostaglandin inhibition from Mefenamic Acid for up to 8 hours of fever and pain relief.",
    keyIngredients: [
      "Paracetamol 125 mg / 5 mL",
      "Mefenamic Acid 50 mg / 5 mL",
    ],
    indications: [
      "Paediatric Fever",
      "Headache & Bodyache",
      "Toothache",
      "Post-Vaccination Pain & Fever",
    ],
    mechanismOfAction:
      "Paracetamol acts centrally to rapidly reset the hypothalamic temperature set-point while Mefenamic Acid peripherally inhibits prostaglandin synthesis for prolonged antipyretic and analgesic coverage.",
    dosingSummary:
      "Weight-based paediatric dosing as directed by the Physician. Shake well before use. (Also available in Paediatric Drops.)",
    storage: "Store in a cool, dry place below 25°C.",
    keyHighlights: [
      "Rapid onset of fever relief with up to 8-hour duration",
      "Delicious orange flavour for stress-free dosing",
      "Well-tolerated paediatric dual mechanism",
    ],
    contraindications: [
      "Dehydrated children, active GI ulceration, or NSAID hypersensitivity",
      "Severe hepatic or renal impairment",
    ],
    imageUrl: "/images/products/infacure-m.png",
    imageAlt: "Paracetamol and Mefenamic Acid suspension official CureAll product image for Infacure-M",
  },
  {
    slug: "infacure-d",
    brandName: "Infacure-D",
    composition: "Aceclofenac, Paracetamol & Serratiopeptidase Tablets",
    strength: "Triple-Action Tablet",
    productCode: "CA-INFACURED",
    packSize: "10 x 10 Tablets",
    worldId: "topical",
    therapeuticCategory: "Pain, Ortho & Inflammation",
    dosageForm: "Tablet",
    rxStatus: "Rx Only",
    tagline: "Triple Action. Complete Relief. Faster Recovery.",
    summary:
      "Smart musculoskeletal combination pairing Aceclofenac, Paracetamol, and proteolytic enzyme Serratiopeptidase to relieve pain, inflammation, and post-operative edema.",
    keyIngredients: ["Aceclofenac", "Paracetamol", "Serratiopeptidase"],
    indications: [
      "Osteoarthritis & Rheumatoid Arthritis",
      "Low Back Pain & Spondylitis",
      "Dental Pain & Post-operative Swelling",
      "Sports Injuries, Sprains & Strains",
    ],
    mechanismOfAction:
      "Aceclofenac provides potent NSAID anti-inflammatory relief with favorable GI tolerability, Paracetamol enhances central analgesia, and Serratiopeptidase breaks down inflammatory exudates to accelerate tissue healing.",
    dosingSummary: "1 tablet twice daily after meals or as directed by the Physician.",
    storage: "Store in a cool, dry & dark place below 25°C.",
    keyHighlights: [
      "Rapid reduction of pain, edema, and musculoskeletal stiffness",
      "Serratiopeptidase accelerates post-operative and ENT recovery",
      "Complementary triple mechanism",
    ],
    contraindications: [
      "Active peptic ulceration, GI bleeding, or severe hepatic/renal failure",
      "Third trimester of pregnancy or aspirin/NSAID-induced asthma",
    ],
    imageUrl: "/images/products/infacure-d.png",
    imageAlt: "Aceclofenac, Paracetamol and Serratiopeptidase tablets official CureAll product image for Infacure-D",
  },
  {
    slug: "infacure-e",
    brandName: "Infacure-E",
    composition: "Etoricoxib 90 mg Tablets IP",
    strength: "90 mg",
    productCode: "CA-INFACUREE",
    packSize: "10 x 10 Tablets",
    worldId: "topical",
    therapeuticCategory: "Pain, Ortho & Inflammation",
    dosageForm: "Tablet",
    rxStatus: "Rx Only",
    tagline: "The Superior Pain Eraser — Once Daily Targeted COX-2 Relief",
    summary:
      "Highly selective once-daily COX-2 inhibitor (>100x COX-2 over COX-1 selectivity) providing potent relief in osteoarthritis, rheumatoid arthritis, and spondylitis with lower GI adverse events.",
    keyIngredients: ["Etoricoxib IP 90 mg"],
    indications: [
      "Osteoarthritis",
      "Rheumatoid Arthritis",
      "Ankylosing Spondylitis",
      "Acute Gouty Arthritis",
    ],
    mechanismOfAction:
      "Selectively inhibits inducible COX-2 enzyme at sites of inflammation while sparing constitutive housekeeping COX-1 in gastric mucosa and platelets.",
    dosingSummary: "90 mg once daily or as directed by the Physician.",
    storage: "Store below 30°C in a dry place protected from moisture.",
    boxedWarning:
      "Cardiovascular & GI Caution: Use the lowest effective dose for the shortest duration consistent with patient treatment goals; evaluate blood pressure and cardiovascular risk factors.",
    keyHighlights: [
      "Highest COX-2 selectivity (>100 times vs. COX-1)",
      "Lower GI risk compared to non-selective NSAIDs",
      "Convenient once-daily dosing",
    ],
    contraindications: [
      "Uncontrolled hypertension, ischemic heart disease, or cerebrovascular disease",
      "Active peptic ulcer or severe hepatic dysfunction",
    ],
    imageUrl: "/images/products/infacure-e.png",
    imageAlt: "Etoricoxib 90 mg tablets official CureAll product image for Infacure-E",
  },
  {
    slug: "infacure-gel",
    brandName: "Infacure Gel",
    composition:
      "Diclofenac Diethylamine 1.16% + Methyl Salicylate 10% + Linseed Oil 3% + Menthol 5% Topical Gel",
    strength: "1.16% / 10% / 3% / 5% w/w",
    productCode: "CA-INFACUREGEL",
    packSize: "30 gm Tube",
    worldId: "topical",
    therapeuticCategory: "Skin & Topical Pain Relief",
    dosageForm: "Topical Gel",
    rxStatus: "OTC",
    tagline: "Powerful Relief. Right Where It Hurts.",
    summary:
      "Fast-absorbing topical analgesic and anti-inflammatory gel combining Diclofenac Diethylamine with cooling Menthol, Methyl Salicylate, and Linseed Oil.",
    keyIngredients: [
      "Diclofenac Diethylamine IP 1.16% w/w",
      "Methyl Salicylate IP 10.00% w/w",
      "Linseed Oil BP 3.00% w/w",
      "Menthol IP 5.00% w/w",
    ],
    indications: [
      "Osteoarthritis & Rheumatoid Arthritis",
      "Joint Pain & Backache",
      "Muscle Pain & Stiffness",
      "Sprains, Strains & Sports Injuries",
    ],
    mechanismOfAction:
      "Diclofenac penetrates inflamed tissues to inhibit local prostaglandin synthesis while Methyl Salicylate and Menthol provide immediate counter-irritant cooling and soothing analgesia.",
    dosingSummary:
      "Apply a thin layer to the affected area and gently massage until absorbed, 2–3 times daily. For external use only.",
    storage: "Store in a cool & dry place. Do not freeze. Not for ophthalmic use.",
    keyHighlights: [
      "Targeted local absorption without systemic GI burden",
      "Dual soothing and cooling comfort",
      "Non-greasy topical base",
    ],
    contraindications: [
      "Do not apply to broken skin, open wounds, or mucous membranes/eyes",
      "Known hypersensitivity to diclofenac or salicylates",
    ],
    imageUrl: "/images/products/infacure-gel.png",
    imageAlt: "Diclofenac Diethylamine, Methyl Salicylate, Linseed Oil and Menthol gel official CureAll product image for Infacure Gel",
  },
  {
    slug: "lc-cure",
    brandName: "LC-Cure Tablet",
    composition: "Levocetirizine 5 mg + Montelukast 10 mg Tablets IP",
    strength: "5 mg + 10 mg",
    productCode: "CA-LCCURE",
    packSize: "10 x 10 Tablets",
    worldId: "respiratory",
    therapeuticCategory: "Respiratory & Allergy Care",
    dosageForm: "Tablet",
    rxStatus: "Rx Only",
    tagline: "Dual Action Allergy & Airway Relief You Can Trust",
    summary:
      "Once-daily dual antihistamine and leukotriene receptor antagonist relieving allergic rhinitis, chronic urticaria, allergic dermatitis, and airway bronchospasm.",
    keyIngredients: [
      "Levocetirizine Dihydrochloride IP 5 mg",
      "Montelukast Sodium IP 10 mg",
    ],
    indications: [
      "Seasonal & Perennial Allergic Rhinitis",
      "Chronic Idiopathic Urticaria",
      "Allergic Dermatitis & Skin Allergies",
      "Allergy-Associated Bronchospasm",
    ],
    mechanismOfAction:
      "Levocetirizine selectively blocks peripheral H1 receptors to stop sneezing, itching, and rhinorrhea, while Montelukast blocks cysteinyl leukotriene receptors to reduce airway edema and bronchospasm.",
    dosingSummary: "1 tablet once daily in the evening or as directed by the Physician.",
    storage: "Store in a cool, dry & dark place below 25°C.",
    keyHighlights: [
      "Dual pathway blockade covering both early and late allergic phases",
      "Effective in rhinitis with or without co-existing asthma",
      "Fast and lasting 24-hour symptom control",
    ],
    contraindications: [
      "End-stage renal disease (CrCl <10 mL/min) for levocetirizine",
      "Monitor for neuropsychiatric events associated with montelukast",
    ],
    imageUrl: "/images/products/lc-cure.png",
    imageAlt: "Levocetirizine 5 mg and Montelukast 10 mg tablets official CureAll product image for LC-Cure",
  },
  {
    slug: "movicure-lc",
    brandName: "Movicure-LC Tablets",
    composition:
      "Coenzyme Q10 100 mg + Lycopene 8000 mcg + L-Glutathione 10 mg + L-Carnitine L-Tartrate 500 mg + EPA & DHA 150 mg",
    strength: "100 mg / 8000 mcg / 10 mg / 500 mg / 150 mg",
    productCode: "CA-MOVICURELC",
    packSize: "3 x 10 Tablets (30-Day Monthly Pack)",
    worldId: "nutrition",
    therapeuticCategory: "Reproductive & Antioxidant Nutrition",
    dosageForm: "Tablet",
    rxStatus: "Nutraceutical",
    tagline: "Smart Antioxidant Care for Better Reproductive Outcomes",
    summary:
      "Comprehensive mitochondrial and antioxidant nutraceutical formulated for PCOS-related subfertility, ovarian reserve support, and male asthenozoospermia.",
    keyIngredients: [
      "Coenzyme Q10 100 mg",
      "Lycopene 8000 mcg",
      "L-Glutathione 10 mg",
      "L-Carnitine L-Tartrate 500 mg",
      "EPA and DHA 150 mg",
    ],
    indications: [
      "Female Infertility (PCOS & Insulin Resistance, Anovulation, Endometriosis, DOR)",
      "Male Asthenozoospermia (Reduced Sperm Motility)",
      "Oxidative Stress in Reproductive Cells",
      "IVF & Conception Nutritional Preparation",
    ],
    mechanismOfAction:
      "CoQ10 and L-Carnitine enhance mitochondrial ATP synthesis in oocytes and spermatozoa, while Lycopene, L-Glutathione, and Omega-3 fatty acids neutralize reactive oxygen species.",
    dosingSummary:
      "1 tablet once daily after food for at least 3–6 months, or as directed by the Physician.",
    storage: "Store in a cool, dry place protected from light and moisture.",
    keyHighlights: [
      "30-day monthly pack engineered for long-term adherence",
      "Supports oocyte quality, sperm motility, and hormonal balance",
      "Evidence-backed antioxidant synergy",
    ],
    contraindications: [
      "Hypersensitivity to fish-derived omega-3s or any ingredient",
    ],
    imageUrl: "/images/products/movicure-lc.png",
    imageAlt: "L-Carnitine, CoQ10 and Lycopene tablets official CureAll product image for Movicure-LC",
  },
  {
    slug: "loprameg",
    brandName: "Loprameg® Capsules",
    composition: "Loperamide Hydrochloride Capsules IP 2 mg",
    strength: "2 mg",
    productCode: "CA-LOPRAMEG",
    packSize: "10 x 10 Capsules",
    worldId: "digestive",
    therapeuticCategory: "Digestive & GI Care",
    dosageForm: "Capsule",
    rxStatus: "Rx Only",
    tagline: "Fast & Effective Control Over Diarrhoea",
    summary:
      "WHO-GMP manufactured 2 mg Loperamide capsules acting locally on gut mu-opioid receptors to normalize intestinal transit and restore confidence.",
    keyIngredients: ["Loperamide Hydrochloride IP 2 mg"],
    indications: [
      "Acute Diarrhoea",
      "Traveller's Diarrhoea (without systemic infection)",
      "Chronic Diarrhoea & IBS-D",
      "Ileostomy Output Reduction",
    ],
    mechanismOfAction:
      "Acts locally on peripheral mu-opioid receptors in the myenteric plexus of the intestinal wall to slow peristalsis, increase water and electrolyte reabsorption, and improve stool consistency without CNS effects at recommended doses.",
    dosingSummary:
      "Adults: Initial dose 4 mg (2 capsules), then 2 mg after each loose stool. Maximum 16 mg/day. Always use with Oral Rehydration Solution (ORS) if dehydration is suspected.",
    storage: "Store below 25°C in a dry place.",
    keyHighlights: [
      "Rapid symptomatic relief and reduced stool frequency",
      "Minimal systemic absorption at therapeutic doses",
      "WHO-GMP quality manufacturing",
    ],
    contraindications: [
      "Bloody diarrhoea, high fever, or bacterial dysentery",
      "Suspected Clostridioides difficile infection or acute ulcerative colitis flare",
      "Children below the approved age in prescribing information",
    ],
    imageUrl: "/images/products/loprameg.png",
    imageAlt: "Loperamide Hydrochloride 2 mg official CureAll product image for Loprameg Capsules",
  },
  {
    slug: "faronee-200",
    brandName: "Faronee-200",
    composition: "Faropenem Sodium 200 mg Tablets",
    strength: "200 mg",
    productCode: "CA-FARONEE200",
    packSize: "10 x 1 x 6 Tablets",
    worldId: "scientific",
    therapeuticCategory: "Systemic Anti-Infectives",
    dosageForm: "Tablet",
    rxStatus: "Rx Only",
    tagline: "Next-Generation Oral Penem Hybrid Antibiotic",
    summary:
      "Next-generation oral beta-lactam penem antibiotic exhibiting exceptional stability against beta-lactamases for resistant respiratory, urinary, bone, and typhoid infections.",
    keyIngredients: ["Faropenem Sodium 200 mg"],
    indications: [
      "Respiratory Tract Infections",
      "ENT Infections",
      "Urinary Tract Infections",
      "Skin & Soft Tissue Infections",
      "Bone & Joint Infections",
      "Typhoid Fever",
    ],
    mechanismOfAction:
      "Combines structural features resistant to beta-lactamase hydrolysis with high-affinity PBP binding, resulting in bactericidal activity against Gram-positive, Gram-negative, and anaerobic pathogens.",
    dosingSummary: "Adults: 1 tablet twice daily or as directed by the Physician.",
    storage: "Store in a cool, dry place protected from moisture.",
    keyHighlights: [
      "Enhanced stability against beta-lactamases",
      "Broad-spectrum efficacy against resistant pathogens",
      "Convenient oral twice-daily regimen",
    ],
    contraindications: [
      "Known hypersensitivity to penems, carbapenems, or beta-lactams",
    ],
    imageUrl: "/images/products/faronee-200.png",
    imageAlt: "Faropenem 200 mg tablets official CureAll product image for Faronee-200",
  },
  {
    slug: "triamcort-40",
    brandName: "Triamcort 40 Injection",
    composition: "Triamcinolone Acetonide Injectable Suspension USP 40 mg/mL",
    strength: "40 mg / 1 mL",
    productCode: "CA-TRIAMCORT40",
    packSize: "1 mL Single-Dose Vial",
    worldId: "topical",
    therapeuticCategory: "Injectable Anti-Inflammatory Care",
    dosageForm: "Injectable Suspension",
    rxStatus: "Rx Only",
    tagline: "Precision Relief. Powerful Long-Acting Anti-Inflammatory Action.",
    summary:
      "Depot intramuscular corticosteroid suspension delivering prolonged anti-inflammatory and analgesic relief in severe arthritic, allergic, and autoimmune flares.",
    keyIngredients: ["Triamcinolone Acetonide USP 40 mg / 1 mL"],
    indications: [
      "Osteoarthritis & Rheumatoid Arthritis",
      "Bursitis & Tendonitis",
      "Gout & Acute Inflammatory Swelling",
      "Severe Allergic Reactions & Asthma",
      "Autoimmune & Vasculitis Disorders",
      "ENT Inflammations & Dermatologic Disorders",
    ],
    mechanismOfAction:
      "Long-acting synthetic glucocorticoid that suppresses leukocyte migration, reverses capillary permeability, and inhibits pro-inflammatory cytokine cascades at the target site.",
    dosingSummary:
      "1 mL (40 mg) via deep intramuscular injection only, or as directed by the Physician. For Registered Medical Practitioner or Hospital use only.",
    storage: "Store below 25°C. Do not freeze. Shake vial well before drawing dose.",
    boxedWarning:
      "FOR INTRAMUSCULAR USE ONLY: Do NOT administer intravenously or subcutaneously. Strictly for administration by a Registered Medical Practitioner or hospital setting.",
    keyHighlights: [
      "Long-acting depot effect reduces dosing frequency",
      "Rapid reduction of joint swelling, pain, and stiffness",
      "Trusted corticosteroid backed by clinical evidence",
    ],
    contraindications: [
      "Intravenous, subcutaneous, or epidural administration",
      "Systemic fungal infections or idiopathic thrombocytopenic purpura",
    ],
    imageUrl: "/images/products/triamcort-40.png",
    imageAlt: "Triamcinolone Acetonide injectable vial official CureAll product image for Triamcort 40",
  },
  {
    slug: "polcure-tablets",
    brandName: "Polcure® Tablets",
    composition: "Calcium Carbonate 1250 mg + Vitamin D3 1000 IU + Zinc Tablets",
    strength: "1250 mg + 1000 IU + 7.5 mg/mcg",
    productCode: "CA-POLCURETAB",
    packSize: "3 x 10 Tablets",
    worldId: "nutrition",
    therapeuticCategory: "Vitamins & Bone Health",
    dosageForm: "Tablet",
    rxStatus: "Rx Only",
    tagline: "The Complete Trio for Strong Bones & Better Life",
    summary:
      "High-strength bone mineralization tablet combining Calcium Carbonate 1250 mg, Vitamin D3 1000 IU, and Zinc to maintain bone density and prevent fractures.",
    keyIngredients: [
      "Calcium Carbonate 1250 mg",
      "Vitamin D3 1000 IU",
      "Zinc Sulphate Monohydrate (eq. to 7.5 mg/mcg Zinc)",
    ],
    indications: [
      "Osteoporosis & Postmenopausal Osteoporosis",
      "Corticosteroid-Induced Osteoporosis",
      "Calcium & Vitamin D3 Deficiency",
      "Elderly & Convalescence",
      "Bone & Joint Disorders",
    ],
    mechanismOfAction:
      "Supplies elemental calcium for skeletal hydroxyapatite matrix while Vitamin D3 maximizes intestinal calcium uptake and Zinc supports osteoblast activity and immune defense.",
    dosingSummary: "Adults: 1 tablet daily or as directed by the Physician.",
    storage: "Store in a cool, dry place below 25°C.",
    keyHighlights: [
      "Maintains bone density and skeletal strength",
      "Improves mobility and helps prevent fragility fractures",
      "Convenient once-daily triple combination",
    ],
    contraindications: [
      "Hypercalcemia, hypercalciuria, or calcium-containing renal stones",
    ],
    imageUrl: "/images/products/polcure-tablets.png",
    imageAlt: "Calcium and Vitamin D3 tablets official CureAll product image for Polcure Tablets",
  },
  {
    slug: "polcure-suspension",
    brandName: "Polcure™ Suspension",
    composition: "Calcium Carbonate, Magnesium, Zinc & Vitamin D3 Suspension",
    strength: "200 mL Liquid Calcium Supplement",
    productCode: "CA-POLCURESUSP",
    packSize: "200 mL Bottle (Mango Flavour)",
    worldId: "nutrition",
    therapeuticCategory: "Vitamins & Bone Health",
    dosageForm: "Oral Suspension",
    rxStatus: "OTC",
    tagline: "Stronger Bones Today, Healthier Tomorrow",
    summary:
      "Great-tasting mango-flavoured liquid bone and muscle mineral supplement combining Calcium, Magnesium, Zinc, and Vitamin D3 for children, pregnant women, and seniors.",
    keyIngredients: ["Calcium Carbonate", "Magnesium", "Zinc", "Vitamin D3"],
    indications: [
      "Osteoporosis & Osteopenia",
      "Pregnancy & Lactation",
      "Childhood Growth & Development",
      "Elderly Bone Care",
      "Convalescence, Muscle Cramps & Weakness",
    ],
    mechanismOfAction:
      "Calcium and Vitamin D3 mineralize bones and teeth, Magnesium supports neuromuscular contraction and relieves cramps, and Zinc accelerates cellular repair and immunity.",
    dosingSummary: "As directed by the Physician or nutrition label. Shake well before use.",
    storage: "Store in a cool, dry place away from sunlight.",
    keyHighlights: [
      "Pleasant mango flavour for superior compliance in children and elderly",
      "Added Magnesium helps reduce muscle fatigue and cramps",
      "Liquid format ideal for patients with dysphagia",
    ],
    contraindications: ["Hypercalcemia or severe renal impairment"],
    imageUrl: "/images/products/polcure-suspension.png",
    imageAlt: "Calcium, Magnesium, Zinc and Vitamin D3 mango suspension official CureAll product image for Polcure Suspension",
  },
  {
    slug: "pandif-dsr",
    brandName: "Pandif-DSR™",
    composition: "Pantoprazole 40 mg (EC) + Domperidone 30 mg (SR) Capsules",
    strength: "40 mg + 30 mg",
    productCode: "CA-PANDIFDSR",
    packSize: "10 x 10 Capsules",
    worldId: "digestive",
    therapeuticCategory: "Digestive & GI Care",
    dosageForm: "Capsule",
    rxStatus: "Rx Only",
    tagline: "Complete Control, Longer Relief for GERD & Dyspepsia",
    summary:
      "Dual-release gastroprotective capsule pairing enteric-coated Pantoprazole 40 mg (>90% acid inhibition) with sustained-release Domperidone 30 mg for 24-hour reflux and motility relief.",
    keyIngredients: [
      "Pantoprazole Sodium IP (Enteric-Coated) 40 mg",
      "Domperidone IP (Sustained-Release) 30 mg",
    ],
    indications: [
      "GERD / Acid Reflux",
      "Erosive Esophagitis",
      "Gastritis & Duodenitis",
      "Functional Dyspepsia",
      "NSAID-Induced Gastritis",
      "Nausea, Bloating & Early Satiety",
    ],
    mechanismOfAction:
      "Pantoprazole irreversibly inhibits gastric parietal H+/K+ ATPase maintaining intragastric pH >4 for up to 24 hours, while sustained-release Domperidone antagonizes peripheral D2 receptors to improve lower esophageal sphincter tone and gastric emptying.",
    dosingSummary:
      "One capsule once daily, preferably 30–60 minutes before breakfast, or as directed by the Physician.",
    storage: "Store in a cool, dry place below 25°C protected from moisture.",
    keyHighlights: [
      "91% symptom relief in GERD and 87.3% healing at 8 weeks in erosive esophagitis",
      "Relieves bloating, nausea, and postprandial fullness",
      "Once-daily sustained-release capsule",
    ],
    contraindications: [
      "Known QT prolongation, moderate-to-severe hepatic impairment, or GI obstruction/hemorrhage",
      "Prolactin-releasing pituitary tumor (prolactinoma)",
    ],
    imageUrl: "/images/products/pandif-dsr.png",
    imageAlt: "Pantoprazole 40 mg and Domperidone 30 mg capsules official CureAll product image for Pandif-DSR",
  },
  {
    slug: "vitofine-z",
    brandName: "Vitofine-Z Syrup",
    composition: "Multivitamin, L-Lysine & Multimineral Sugar-Free Syrup",
    strength: "200 mL Nutritional Syrup",
    productCode: "CA-VITOFINEZ",
    packSize: "200 mL Bottle (Sugar Free)",
    worldId: "nursery",
    therapeuticCategory: "Paediatric Care",
    dosageForm: "Oral Syrup",
    rxStatus: "Nutraceutical",
    tagline: "Complete Nutrition, Stronger Tomorrow",
    summary:
      "Sugar-free daily multivitamin and multimineral tonic fortified with Lycopene, L-Lysine, Zinc, and B-complex vitamins to support childhood growth, immunity, and energy.",
    keyIngredients: [
      "Lycopene 1000 mcg",
      "Vitamin B3 7.5 mg",
      "L-Lysine 5 mg",
      "Zinc 5 mg",
      "Vitamin C 2.5 mg",
      "Vitamin D3 1.25 mg",
      "Vitamin B6 0.7 mg",
      "Vitamin A 375 mcg",
    ],
    indications: [
      "General Weakness & Fatigue",
      "Poor Appetite & Nutritional Deficiencies",
      "Convalescence & Post-Illness Recovery",
      "Support During Growth Spurts",
      "Increased Physical & Mental Stress",
    ],
    mechanismOfAction:
      "Delivers essential water- and fat-soluble micronutrients alongside amino acid L-Lysine and antioxidant Lycopene to fuel cellular metabolism, tissue growth, and immune defense.",
    dosingSummary:
      "Children (2–12 years): 5 mL once daily or as directed by the Physician. Shake well before use.",
    storage: "Store in a cool, dry place away from direct sunlight.",
    keyHighlights: [
      "Sugar-free syrup with high palatability",
      "Supports physical growth, brain development, and immunity",
      "Value 200 mL family pack",
    ],
    contraindications: ["Hypersensitivity to any vitamin or excipient"],
    imageUrl: "/images/products/vitofine-z.png",
    imageAlt: "Multivitamin with L-Lysine sugar-free syrup official CureAll product image for Vitofine-Z",
  },
  {
    slug: "rosacure-r",
    brandName: "Rosacure-R® Tablets",
    composition:
      "Rosehip Extract 375 mg + Mucopolysaccharide 220 mg + Collagen Peptide Type-II 50 mg + Sodium Hyaluronate 30 mg + Chondroitin 200 mg + Vit C & D3",
    strength: "375 / 220 / 50 / 30 / 200 / 35 mg",
    productCode: "CA-ROSACURER",
    packSize: "3 x 10 Tablets (30-Tablet Monthly Pack)",
    worldId: "nutrition",
    therapeuticCategory: "Joint & Cartilage Nutrition",
    dosageForm: "Tablet",
    rxStatus: "Nutraceutical",
    tagline: "A Key to Healthy Cartilage — Because Every Step Deserves Care",
    summary:
      "Science-backed 7-ingredient joint and cartilage care nutraceutical clinically formulated to reduce pain and stiffness, restore synovial lubrication, and rebuild articular cartilage.",
    keyIngredients: [
      "Rosehip Extract (Rosa canina) 375 mg",
      "Mucopolysaccharide (GAGs) 220 mg",
      "Collagen Peptide Type-II (Undenatured) 50 mg",
      "Sodium Hyaluronate 30 mg",
      "Chondroitin Sulphate 200 mg",
      "Vitamin C 35 mg & Vitamin D3",
    ],
    indications: [
      "Osteoarthritis",
      "Rheumatoid Arthritis",
      "Joint Pain & Morning Stiffness",
      "Cartilage Degeneration",
      "Post-Traumatic Joint Conditions",
    ],
    mechanismOfAction:
      "Undenatured Collagen Type-II promotes oral tolerance to protect joint cartilage, Sodium Hyaluronate and GAGs improve synovial fluid viscosity, while Rosehip Extract and Chondroitin reduce inflammatory joint degradation.",
    dosingSummary: "1 tablet twice daily or as directed by the Physician.",
    storage: "Store in a cool, dry place below 25°C.",
    keyHighlights: [
      "Complete 7-component cartilage matrix and synovial care formula",
      "Clinically supported reduction in OA pain and stiffness",
      "Well-tolerated long-term joint support",
    ],
    contraindications: ["Known allergy to any constituent"],
    imageUrl: "/images/products/rosacure-r.png",
    imageAlt: "Collagen Peptides, Sodium Hyaluronate, Chondroitin and Vitamin C tablets official CureAll product image for Rosacure-R",
  },
];

export const VERIFIED_REGULATORY_ITEMS = [
  {
    code: "WHO-GMP",
    title: "WHO-GMP Certified",
    detail:
      "Referenced on CureAll product documentation (Camcure D3 and Loprameg Capsules) for validated manufacturing quality.",
  },
  {
    code: "DCGI APPROVED",
    title: "DCGI Approved Combination",
    detail:
      "Referenced on CX-CURE CL 200 documentation for its dual-release Cefixime + Cloxacillin ER + Lactic Acid Bacillus formulation.",
  },
  {
    code: "IP / BP / USP",
    title: "Pharmacopoeial Grade Standards",
    detail:
      "Active pharmaceutical ingredients formulated to Indian Pharmacopoeia (IP), British Pharmacopoeia (BP), and USP specifications.",
  },
  {
    code: "CUREALL CARE",
    title: "Quality • Safety • Consistency • Reliability",
    detail:
      "Protected Alu-Alu blisters, child-friendly liquid formulations, and clear storage directives across all 26 products.",
  },
];
