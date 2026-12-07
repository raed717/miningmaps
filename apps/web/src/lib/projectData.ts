export type LinkPreview = {
  textPreview?: string;
  description?: string;
  image?: string;
  url: string;
};

export type VideoLink = {
  title: string;
  description?: string;
  vimeoUrl?: string;
  youtubeUrl?: string;
  googleDriveUrl?: string;
  driveUrl?: string;
  url?: string;
};

export type KuulaFrame = {
  src: string;
  width: number;
  height: number;
  allowFullScreen?: boolean;
};

export type GalleryType = "mosaic" | "mosaique" | "carousel" | "grid" | "masonry";

export type ProjectSection =
  | {
      heading: string;
      type: "bullet_list";
      image?: string;
      imageCaption?: string;
      content: string[];
      links?: LinkPreview[];
      VideoLinks?: VideoLink[];
    }
  | {
      heading?: string;
      type: "paragraph";
      image?: string;
      imageCaption?: string;
      content: string;
      links?: LinkPreview[];
      VideoLinks?: VideoLink[];
    }
  | {
      heading?: string;
      type: "SimpleImage";
      image: string;
      imageCaption?: string;
      links?: LinkPreview[];
      VideoLinks?: VideoLink[];
    }
  // slide show or gallery of simple images
  | {
      heading?: string;
      type: "ImageGallery";
      galleryType?: GalleryType;
      images: {
        src: string;
        alt?: string;
        caption?: string;
      }[];
    }
  | {
      heading?: string;
      type: "PdfDocuments";
      documents: {
        fileUrl: string;
        fileName?: string;
        description?: string;
      }[];
    }
  | {
      heading?: string;
      type: "kuulaFrame";
      kuulaFrame: KuulaFrame;
    }
  | {
      heading?: string;
      type: "table";
      caption?: string;
      headers: string[];
      rows: (string | number)[][];
      links?: LinkPreview[];
      VideoLinks?: VideoLink[];
    }
  // A confidential document that is never on the site, available on request by email
  // (src/components/document-request.tsx opens an email to the project's contact address).
  | {
      heading?: string;
      type: "DocumentRequest";
      /** The document's name, e.g. "Mt Wells Group of Projects – December 2026 update". */
      title: string;
      content?: string;
    };

export type QuickFact = {
  label: string;
  value: string;
};

export interface Project {
  id: string;
  type?: "project" | "subproject";
  /** What the listing is (projects.category); set by the server. See src/lib/projectCategories.ts. */
  category?: import("@/lib/projectCategories").ProjectCategory;
  /** Commodity keys, primary first (projects.commodities); set by the server. See src/lib/projectCommodities.ts. */
  commodities?: import("@/lib/projectCommodities").CommodityKey[];
  title: string;
  summary: string;
  region: string;
  image: string;
  coordinates: [number, number];
  sections: ProjectSection[];
  isForSale?: boolean;
  quickFacts?: QuickFact[];
  date?: string;
  author?: string;
  contactEmail?: string;
  tags?: string[];
  /** Server-set: the English tags when `tags` is translated, so filters match in every language. */
  tagKeys?: string[];
  parentProjectId?: string;
  subProjectIds?: string[];
}

export const projects: Project[] = [
  {
    id: "sub-001",
    title: "Goldin Rock Properties - British Columbia",
    type: "subproject",
    isForSale: true,
    parentProjectId: "bc-005",
    coordinates: [53.0681, -121.639125],
    image:
      "https://images.unsplash.com/photo-1672851612972-651dd2bb6363?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    summary: "Goldin Rock Resources Inc. - Mount Burns Property",
    region: "British Columbia, Canada",
    sections: [
      {
        heading: "Gold Potential Assessment",
        type: "paragraph",
        content: `
Based on historical reports and high-grade sampling results, the Mount Burns Property demonstrates significant gold exploration potential. Historical data references grades of up to 21 ounces of gold per ton from specific mineralized zones.

For illustrative purposes only, a hypothetical high-grade zone containing 100,000 tons of material at this grade would represent approximately 2.1 million ounces of gold. Using recent gold prices, this equates to a theoretical in-situ gross value exceeding USD $9.1 billion.

While these figures highlight the property's potential, additional due diligence is required. Independent verification by a Qualified Person under NI 43-101 standards is necessary to determine whether reported grades are representative of a larger mineralized body. Further drilling, resource classification, and metallurgical testing are also required to assess economic viability and recoverable gold content.

The property is located near Stanley, British Columbia, approximately 4 km from Wells and the historic Barkerville mining district, at coordinates 53.068100° N, -121.639125° W.
  `,
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/British-Columbia/TL_GoldinRock_2025111_page-0001.jpg",
      },
    ],
  },
  // Alaska
  {
    id: "ak-001",
    title: "Alaska - Nikolai Nickel Copper Cobalt & Port Snettisham Projects",
    summary:
      "Large-scale polymetallic resource and successful iron ore marketing project in Alaska.",
    region: "Alaska, USA",
    image:
      "https://images.unsplash.com/photo-1574788901656-6a9ee34a3fa7?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [63.2, -145.5],
    isForSale: false,
    date: "2024-03-15",
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Nickel", "Copper", "Cobalt", "Platinum", "Gold", "Gallium", "Tin"],
    quickFacts: [
      { label: "Commodities", value: "Ni, Cu, Co, PGE, Au, Gu, Sn" },
      { label: "Area", value: "Alaska, USA" },
      { label: "Status", value: "Sold" },
    ],
    sections: [
      {
        heading: "Nikolai Project Resource",
        type: "bullet_list",
        image: "/images/projects/Alaska/1.png",
        content: [
          "813 million tonnes grading 0.29% NiEq (896 Mt Inferred)",
          "3.871 billion pounds of nickel (4.225 Blbs Inferred)",
          "1.276 billion pounds of copper (1.040 Blbs Inferred)",
          "303 million pounds of cobalt (327 Mlbs Inferred)",
          "4.0 million ounces of PGE (Pt & Pd), plus gold (3.4M ounces of PGE (Pt & Pd) Inferred, plus gold)",
          "5.177 billion pounds of NiEq metal (5.406 Blbs of NiEq metal Inferred)",
        ],
        links: [
          {
            textPreview: "Read the full Resource Report",
            description:
              "Detailed breakdown of the Nikolai project resources, cobalt equivalents and geological models.",
            image:
              "https://images.unsplash.com/photo-1574788901656-6a9ee34a3fa7?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            url: "https://example.com/nikolai-report",
          },
        ],
      },
      {
        heading: "Alaska Marketing Pitch Deck & Success",
        type: "paragraph",
        image: "/images/projects/Alaska/2.jpg",
        content:
          "Adamson Geomatics has been consulting for prospectors and mining companies producing marketing materials for mining projects since 2011. The Alaska Iron Ore maps were made in 2011 and 2012. The project was successfully sold using my marketing materials.",
      },
      {
        heading: "Port Snettisham & Claim Staking",
        type: "paragraph",
        image: "/images/projects/Alaska/3.png",
        content:
          "Commodity: Iron (Port Snettisham) Mining - Alaska Iron Ore Deposit.\n\nIncluded the generation of comprehensive Alaska Claim Staking Maps to solidify mineral tenure and project boundaries.",
      },
    ],
  },
  // Alberta
  {
    id: "bc-002",
    title: "Alberta",
    summary: "Alberta…not only oil!",
    region: "Alberta, Canada",
    image:
      "https://images.unsplash.com/photo-1586399254662-c8948cd73421?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [53.0667, -121.5167],
    isForSale: false,
    date: "2024-04-10",
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Uranium"],
    quickFacts: [
      { label: "Commodity", value: "Uranium" },
      { label: "Region", value: "Athabasca Basin, Alberta" },
    ],
    sections: [
      {
        heading: "Project Scope",
        type: "paragraph",
        content:
          "Alberta also hosts uranium prospects in the northern regions of the province (as does neighbouring northern Saskatchewan).",
      },
      {
        heading: "Alberta Uranium Occurrences (Athabasca Region)",
        type: "paragraph",
        image: "/images/projects/Alberta/1.jpg",
        content: "Alberta uranium prospect",
      },
    ],
  },
  // Arizona – Troy Ranch Cu-Mo Prospect
  {
    id: "az-001",
    title: "TR Copper-Molybdenum Prospect - Arizona",
    summary:
      "Troy Ranch Cu-Mo Prospect — a drill-ready porphyry copper-molybdenum target in the Dripping Springs District, Pinal County, Arizona. 5-year lease and exclusive purchase option with 8 identified drill-ready locations. Adjacent to Resolution Copper Mining (Rio Tinto / BHP JV).",
    region: "Arizona, USA",
    image:
      "https://images.unsplash.com/photo-1549318558-02fe75fc51d2?q=80&w=1036&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [33.3, -111.1], // TODO: confirm exact coordinates – Dripping Springs District, Pinal County
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Copper", "Molybdenum", "Porphyry", "For Sale"],
    quickFacts: [
      { label: "Asset Name", value: "TR Copper-Molybdenum Prospect" },
      {
        label: "Location",
        value: "Dripping Springs District, Pinal County, Arizona, USA",
      },
      {
        label: "Jurisdiction",
        value: "Tier-1 mining jurisdiction; Arizona copper belt",
      },
      {
        label: "Land Tenure",
        value:
          "Arizona State leases & BLM mining claims; drilling permits approved",
      },
      { label: "Commodities", value: "Copper (Cu), Molybdenum (Mo)" },
      { label: "Deposit Style", value: "Porphyry Cu-Mo system" },
      {
        label: "Resource Status",
        value: "No NI 43-101 / JORC compliant resource defined yet",
      },
      {
        label: "Stage",
        value: "Early-stage exploration / drill-ready delineation",
      },
    ],
    sections: [
      {
        heading: "Prospecting, Ownership and Infrastructure Map",
        type: "SimpleImage",
        image: "/images/projects/Arizona/1.jpg",
        imageCaption:
          "Prospecting, ownership and infrastructure map — Troy Ranch Cu-Mo Prospect area",
      },
      {
        heading: "Executive Summary",
        type: "paragraph",
        content:
          "The Troy Ranch Cu-Mo Prospect is an early-stage, drill-ready porphyry copper-molybdenum target located in the Dripping Springs District, Pinal County, Arizona — a Tier-1 mining jurisdiction within the established Arizona copper belt. The property is held under Arizona State leases and BLM mining claims with drilling permits reported as approved. No NI 43-101 or JORC compliant resource has been defined yet, positioning this as a ground-floor exploration opportunity with significant upside potential.",
      },
      {
        heading: "Historical Drilling & Assays",
        type: "bullet_list",
        content: [
          "Phase 1 records indicate continuous mineralization exceeding 0.1% Cu down to approximately 2,000 ft (610 m).",
          "42 drill samples from historical hole TR-3 averaged approximately 1,250 ppm Cu (0.125% Cu).",
          "Core observations confirm porphyry-style alteration and sulfide mineralization.",
        ],
      },
      {
        heading: "Historical Drill Assay Summary",
        type: "table",
        caption:
          "Summary of historical drilling data from the Troy Ranch property.",
        headers: ["Parameter", "Value"],
        rows: [
          ["Drill Hole", "TR-3"],
          ["Number of Samples", "42"],
          ["Average Cu Grade", "~1,250 ppm (0.125% Cu)"],
          ["Mineralization Depth", ">2,000 ft (610 m)"],
          ["Mineralization Threshold", ">0.1% Cu continuous"],
          [
            "Alteration Style",
            "Porphyry-style alteration & sulfide mineralization",
          ],
        ],
      },
      {
        heading: "Exploration Completed to Date",
        type: "bullet_list",
        content: [
          "Detailed surface geological mapping, phase mapping, and structural interpretation.",
          "Geochemical sampling, assay compilation, and petrochemical/pluton-vector studies.",
          "Induced Polarization (IP) and geophysical interpretations identifying subsurface target zones.",
        ],
      },
      {
        heading: "Immediate Work Program & Drill Targets",
        type: "bullet_list",
        content: [
          "8 drill-ready locations identified, focusing on mapped structural corridors, diabase units, tension-fracture arrays, and intrusive contact zones.",
          "Proposed initial budget: $1.0 million drilling and coring campaign under an independent Qualified Person (QP) to delineate grade, continuity, and scale.",
        ],
      },
      {
        heading: "Transaction Structure & Acquisition Terms",
        type: "table",
        caption: "5-year lease and exclusive purchase option terms.",
        headers: ["Term", "Details"],
        rows: [
          ["Structure", "5-year lease and exclusive purchase option"],
          [
            "Option Consideration",
            "$155,000 per year (up to $775,000 over five years)",
          ],
          [
            "Work Commitment",
            "$1.0 million initial drilling and coring program",
          ],
          [
            "100% Buyout Price",
            "$3.0 million cash exercise to acquire 100% asset ownership",
          ],
          [
            "Total Indicative Cost",
            "$4.775 million plus $1.0 million work program (before holding/transaction costs)",
          ],
        ],
      },
      {
        heading: "Key Considerations & Catalysts",
        type: "bullet_list",
        content: [
          "Strategic Adjacency: Property located directly adjacent to claims held by Resolution Copper Mining LLC (Rio Tinto 55% / BHP 45% JV), providing major-company validation to the district.",
          "Asymmetric Risk/Reward: The 5-year option structure allows an incoming investor to test the system and derisk continuity with a modest $1.0M work commitment before committing to the $3.0M buyout.",
          "Clear Valuation Re-Rating Catalyst: Near-term drilling oriented toward transitioning historical and conceptual mineralization into a Maiden NI 43-101 / S-K 1300 / JORC compliant Mineral Resource Estimate.",
          "Technical Pedigree: Project targets developed by MagmaChem (co-founded by geologist Stanley B. Keith), whose structural/petrochemical target models are credited with contributions to 20 global discoveries.",
        ],
      },
    ],
  },
  // Australia
  {
    id: "sk-004",
    title: "Australia / New Zealand",
    summary: "",
    region: "Australia / New Zealand",
    image: "/images/projects/Australia-New-Zealand/1.png",
    coordinates: [-25.2744, 133.7751],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Copper", "Lithium", "Nickel", "Gold", "Uranium"],
    quickFacts: [
      { label: "Scope", value: "Multiple Projects" },
      { label: "Regions", value: "Australia, New Zealand" },
      { label: "Commodities", value: "Cu, Li, Ni, Au, U" },
    ],
    sections: [
      {
        heading: " Summary of Projects in Australia and New Zealand",
        type: "bullet_list",
        content: [
          "COPPER - Project K, Project Y, Mt Diamond, Mt Wells, Copperfield",
          "LITHIUM -  Project K",
          "NICKEL - Gazelle, Project K",
          "URANIUM  - Project K, Project Y, Gazelle etc",
          "GOLD - Wetherstones, Project K, Project Y",
          "FERTILIZER/GAS -  Lock coal conversion (urea, hydrogen, syngas)",
          "HYDROGEN -  Blue (ex coal), green (renewables) and natural hydrogen project",
          "OIL -  Virgin oilfield in Australia. Oil and gas discovered in drilling, free oil noted.",
          "ZINC/COPPER/GOLD -  Goulburn Zn-Cu-Au project.  High grades, close to existing Woodlawn mill.",
          "COAL TO OIL -  Conversion of high-oil content coal to oil, gas (including potential for hydrogen)",
          "FERTILIZER -  Major shareholding in listed fertilizer producing company.",
          "REAL ESTATE -  21,000 hectares with renewable energy and subdivision potential.",
        ],
      },
      {
        type: "ImageGallery",
        galleryType: "masonry",
        images: [
          {
            src: "/images/projects/Australia-New-Zealand/1.png",
          },
          {
            src: "/images/projects/Australia-New-Zealand/2.png",
          },
          {
            src: "/images/projects/Australia-New-Zealand/3.png",
          },
          {
            src: "/images/projects/Australia-New-Zealand/4.png",
          },
        ],
      },
      {
        heading: "HIGH GRADE GOLD DEPOSIT",
        type: "bullet_list",
        content: [
          "Geologists have estimated 500 million cubic metres of gold at the Wetherstones Goldfield.",
          "Gold grades from sampling the conglomerate averaged 37.9 g/m3 (bonanza grade) over a distance of at least 200 metres, and the overlying eluvial/alluvial ore 0.578 g/m3",
          "Bulk sampling of the overlying ore graded 712 g/m3, and bulk sampling of the conglomerate produced 4.06 g/m3 (Thomson, 1930's).",
          "The average grade of the overlying deposit from surface from more recent drilling averaged 0.835 g/m3",
          "A sample of pyrite-rich ore from the Golden Crescent drive assayed 30 ounces of gold per tonne",
          "Three recent drilling programs have confirmed the continuation of the Wetherstones deposit, with gold grades of up to 33g/m3 over 1 metre recorded.",
          "The pyrite comprises 6% of the ore by weight, equivalent to an additional 5.6 g/t gold. The gold in the pyrite significantly increases the overall gold grades in the Wetherstones conglomerate and including the overlying resources.",
        ],
      },
      {
        heading: "HARD ROCK EXPANSION POTENTIAL",
        type: "bullet_list",
        content: [
          "The majority of the higher grade gold in the Wetherstones placer deposit lies near to and just above the underlying basement contact; however, there are also high grade zones being intersected in upper levels",
          "For the commercial development of the project, once exploration has been completed and ore reserves proven, it is proposed a mining operation be established on the Wetherstones gold deposit, processing up to 700 tonnes per hour of ore (up to 6.1 million tonnes/annum)",
          "The project area has substantial potential for associated hard rock deposits",
          "Previous exploration so far has discovered numerous gold deposits in the region around OUM's tenement east of Wetherstones (up to 1,200 oz Au at 13 to 20g/t).",
        ],
      },
    ],
  },
  // British Columbia BC
  {
    id: "bc-005",
    title: "British Columbia",
    summary: "Little Fort Polymetallic Claim # 1106809",
    region: "British Columbia, Canada",
    subProjectIds: [
      "sub-001",
      "sub-002",
      "sub-004",
      "sub-005",
      "sub-006",
      "sub-007",
      "sub-008",
    ],
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/b7/City_of_Kamloops.jpg",
    coordinates: [54.901851, -125.133194],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Gold", "Copper", "Silver", "Placer", "GIS", "Land Management"],
    quickFacts: [
      { label: "Properties", value: "Multiple" },
      { label: "Commodities", value: "Au, Cu, Ag, Pb, Zn" },
      { label: "Services", value: "GIS, Land Management, Mapping" },
    ],
    sections: [
      {
        heading: "Goldin Rock Resources Inc. – Mount Burns Property",
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/3.jpg",
      },
      {
        heading: "",
        type: "paragraph",
        content:
          "Prospective Burns Mtn area near Barkerville, B.C.\n* Full 43-101 Geological Evaluation Report available on request.\n* Straddles both north and south sides of Barkerville Hwy 26 between Stanley and Wells, B.C., sites of historic gold rush in the late 1800s to early 1900s.\n* Property includes 7 contiguous claims, all in good standing (MTO link).",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/4.jpg",
      },
      {
        type: "paragraph",
        content:
          "Claim 339096 is located 3.5 km south-west of Barkerville Gold Mine's Cariboo Gold Project Cow Mountain Mine which is in feasibility stage (acquired by Osisko Development Corp. in 2018):",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/5.jpg",
      },
      {
        type: "paragraph",
        content:
          "* 1,100 Hectares of hard rock mineral claims and 131 hectares of placer claims\n  * Historical hard rock and placer gold finds on property\n    * The subject site, Burns Mountain was the first hard rock mine in the 1800's and used a simple 5 stamp mill to crush rock and retrieve the gold in a small-scale operation. The north face of Burns Mountain has not been touched and is ready for productive mining.\n      See report on this property's history, past exploration. Year-round access to Quesnel, major highways via Barkerville Hwy\n* US Listed Public Company in excellent standing can be included in package sale.",
      },
      {
        heading: "Golden Tiger Minerals – Tiger Property",
        type: "paragraph",
        image: "/images/projects/British-Columbia/6.jpg",
        content:
          "Gold and other precious metal potential.\nMineralized quartz float and coincidental soil and stream anomalies were discovered on the property in 1991, samples of mineralized vein float up to 0.20 metres in size returning up to 8.23 g/t Au, 249.3 g/t Ag, 844 ppm Cu and 0.41% Pb. Click here to see presentation.",
      },
      {
        heading: "Golden Tiger Minerals – Sikanni Property",
        type: "paragraph",
        image: "/images/projects/British-Columbia/7.jpg",
        content:
          "GOLDEN TRIANGLE AREA GOLD CLAIM!\nIn 2021, grades from historical trenching included 4.87% Cu and 64.8 ppm Ag over 0.50 metres and a grab sample of 5.92% Cu and 53.1 ppm Ag.",
      },
      {
        heading: "Golden Tiger Minerals – Millar Property",
        type: "paragraph",
        image: "/images/projects/British-Columbia/8.jpg",
        content:
          "The CY 3 vein features a grab sample returning 2.97 g/t gold from a rusty, siliceous shear zone about 20 metres long, striking 250° with disseminated chalcopyrite and arsenopyrite throughout.\nThe Red 23 showing is at the far north claim boundary. This showing is underlain primarily by the Hazelton Group of sedimentary rocks similar to the Eskay Creek package consisting of silicified black argillite with traces of pyrrhotite. The Red 23 showing is within an intense iron oxide alteration containing 3-5% pyrrhotite and pyrite with 1-3 mm wide quartz veinlets.\nSeveral projects in Golden Triangle and B.C Interior for sale",
        links: [
          {
            textPreview:
              "Click here to see presentation on Golden Tiger Minerals Projects.",
            url: "https://www.dropbox.com/scl/fi/4e25637h6u2ycss1b3e81/BarryGoldenTigerMineralsPresentation_20250524.pdf?rlkey=3eug6j5onlxu3vyq6d6leqj44&e=1&st=7fzoqb0p&dl=0",
          },
        ],
      },
      {
        heading: "Placer Claim Mapping",
        type: "paragraph",
        image: "/images/projects/British-Columbia/9.jpg",
        content: "Wells / Barkerville, B.C – Cariboo Region",
      },
      {
        heading: "Surveyed parcel & mineral claim overlays",
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/10.jpg",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/11.jpg",
      },
      {
        heading: "Remote Sensing / Satellite Imagery Analysis:",
        type: "paragraph",
        content:
          "As well as mining property maps, Adamson Geomatics also creates advanced GIS maps for the forestry, oil and gas, transportation, utilities, infrastructure and environmental industries.\nBelow are figures for the Whatshan Lake Vegetation Monitoring Reports for 2015 and 2016 that Adamson Geomatics completed for G3 Consulting Ltd. on behalf of BC Hydro.\nTransect mapping was conducted with a GPS, and bathymetry was produced from depth readings obtained from a sonar device. Depth data was processed in ArcGIS and sample points were overlaid. Image classification and NDVI analysis was conducted on satellite imagery.",
        links: [
          {
            textPreview: "2015 Report (maps on pages 65-99)",
            url: "https://www.bchydro.com/content/dam/BCHydro/customer-portal/documents/corporate/environment-sustainability/water-use-planning/southern-interior/clbmon-55-yr2-2015-09-01.pdf",
          },
          {
            textPreview:
              "2016 Report (maps on pages 51-58, pages 60-67 and pages 130 - 142)",
            url: "https://www.bchydro.com/content/dam/BCHydro/customer-portal/documents/corporate/environment-sustainability/water-use-planning/southern-interior/wgsmon-2-yr10-2016-09-27.pdf",
          },
        ],
      },
      {
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/12.jpg",
        heading: "Spectral Classification Maps",
      },
      {
        heading: "Remote Sensing — Spectral Analysis & LiDAR Sample Cases",
        type: "paragraph",
        content:
          "Examples of Remote Sensing — Spectral Analysis (Sentinel Satellite Imagery) and LiDAR Digital Terrain Modelling (DTM) completed across British Columbia mineral occurrences:\n• NDVI derived from Sentinel Imagery (greener areas indicate healthier vegetation cover) — BC MINFILE 082JSW018.\n• Iron Oxide spectral analysis (Band Ratio B4/B2) derived from Sentinel Imagery (red areas highlight where iron oxide alteration is showing up strongest) — BC MINFILE 082JSW018.\n• Digital Terrain Model (DTM) derived from LiDAR for bare-earth structural and topographic visualization — BC MINFILE 093F 037.",
        links: [
          {
            textPreview: "BC MINFILE 082JSW018 (Spectral Analysis Location)",
            url: "https://minfile.gov.bc.ca/summary.aspx?minfilno=082JSW018",
          },
          {
            textPreview: "BC MINFILE 093F 037 (LiDAR DTM Location)",
            url: "https://minfile.gov.bc.ca/summary.aspx?minfilno=093F++037",
          },
        ],
      },
      {
        heading: "Sentinel Spectral Analysis (NDVI & Iron Oxide) & LiDAR DTM",
        type: "ImageGallery",
        galleryType: "grid",
        images: [
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790758749/NDVI_ekagwl.jpg",
            alt: "NDVI derived from Sentinel Imagery (MINFILE 082JSW018)",
            caption:
              "NDVI derived from Sentinel Imagery — more green indicates healthy vegetation (BC MINFILE 082JSW018).",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790758749/Iron_Oxide_yajocz.jpg",
            alt: "Iron Oxide Spectral Analysis (B4/B2) derived from Sentinel Imagery (MINFILE 082JSW018)",
            caption:
              "Iron Oxide spectral analysis (B4/B2) derived from Sentinel Imagery — red areas show where iron oxide alteration is strongest (BC MINFILE 082JSW018).",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790758750/lidar_blackwater_wxdfmb.png",
            alt: "Digital Terrain Model (DTM) derived from LiDAR (MINFILE 093F 037)",
            caption:
              "Digital Terrain Model (DTM) derived from LiDAR for terrain and structural visualization (BC MINFILE 093F 037).",
          },
        ],
      },
      {
        heading: "Land Management & Land Development",
        type: "paragraph",
        content:
          "Adamson Geomatics was the Land Manager for Barkerville Gold Mines (now owned by Osisko Development Corp) from 2017-2023.",
        links: [
          {
            textPreview: "osiskodev.com",
            url: "https://osiskodev.com/",
          },
          {
            textPreview: "Barkerville Gold Mines",
            url: "https://miningmaps.wordpress.com/2023/08/07/barkerville-gold-mines/",
          },
        ],
      },
      {
        heading: "Key accomplishments there included:",
        type: "bullet_list",
        content: [
          "Registering undersurface rights that were erroneously registered to another company in the name of the rightful owner, BGM. This resulted in gold rights being added to the area of the Cariboo Gold Project near Lowhee Creek covering an estimated 1 million ounces of gold!",
          "Negotiating the purchase of 4050 Bowron Lake Road (Ballarat 5F) and around ten other private properties in the town of Wells",
          "Correcting the mineral lease application for the Cow Mountain mineral lease, registering over 13 million dollars of work to the contiguous property block that would have been lost due to a third party contractor error.",
        ],
      },
      {
        type: "paragraph",
        content:
          "Mr. Adamson has a Letter of Reference from Barkerville Gold Mines for my work there, and a recommendation from the President of the Company, Chris Lodder who says Mr. Adamson is the “best lands guy in the business”. Along with these accomplishments, Mr. Adamson led the development of major infrastructure projects for the Province of British Columbia and this mining company, including the cell tower and power line right of way projects. For more information, email chris@miningpropertymaps.com.",
      },
      {
        heading: "Little Fort Polymetallic Project – Video Overview",
        type: "paragraph",
        content:
          "Aerial drone survey and site access footage for the Little Fort Polymetallic Claim (#1106809).",
        VideoLinks: [
          {
            title:
              "Little Fort Polymetallic Claim – Drone Survey & Site Access",
            description:
              "Aerial perspective, outcrop geology, and terrain survey for Little Fort Polymetallic Claim #1106809.",
            googleDriveUrl:
              "https://drive.google.com/file/d/1ZouSU5N_rsUK0T9h5YQsqk8glwFxTpwr/view",
          },
        ],
      },
      {
        heading: "Residential & Rural Real Estate – British Columbia",
        type: "paragraph",
        content:
          "Looking for B.C Real Estate? We work with several realtors, mortgage brokers and surveyors. We can direct you to knowledgeable professionals with proven track records no matter what your B.C Real estate needs are. This includes non mining properties such as vacant rural land, which Adamson Geomatics specializes in, and also residential real estate throughout B.C - for which we refer clients to our partner realtors.\n\nFor clients who prefer to buy direct from owner, Adamson Geomatics has closed over a dozen residential and commercial purchase and sale agreements and can assist with review of property disclosure statements, title searches, survey plans and order land title documents and submit Land Title Office forms. Note a notary would be required to sign off.",
      },
    ],
  },
  // British Columbia - Little Fort Polymetallic Claim
  {
    id: "bc-241",
    title: "Little Fort Polymetallic Claim",
    summary:
      "Little Fort Polymetallic Claim #1106809 - 362 hectares of VMS potential, 1 hour north of Kamloops, BC.",
    region: "British Columbia, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229477/WhatsApp_Image_2026-08-18_at_5.45.11_AM_a6zdhd.jpg",
    coordinates: [50.809336, -120.406309],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Copper", "Zinc", "Gold"],
    quickFacts: [
      { label: "Size", value: "362 Hectares" },
      { label: "Commodities", value: "Cu, Zn, Au" },
      { label: "Tenure", value: "Claim #1106809" },
    ],
    sections: [
      {
        heading: "360° Site Panorama",
        type: "kuulaFrame",
        kuulaFrame: {
          src: "https://kuula.co/share/LZv7Y/collection/7TDcn?logo=1&info=0&fs=1&vr=1&sd=1&initload=0&thumbs=1&alpha=0.91",
          width: 800,
          height: 600,
          allowFullScreen: true,
        },
      },
      {
        heading: "Drone footage image of outcrop",
        type: "SimpleImage",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229475/WhatsApp_Image_2026-08-18_at_3.46.28_AM_juejfo.jpg",
        imageCaption:
          "the slope angle for the outcrop is 36 deg, length is 15.2 m, with 9.2 m height difference",
      },
      {
        type: "ImageGallery",
        galleryType: "masonry",
        images: [
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788441914/WhatsApp_Image_2026-09-02_at_6.11.50_PM_uqtutc.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788441409/1000059230_oevopb.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788441409/1000059226_ijmq12.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788441410/1000059238_gogxal.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788441410/1000059228_ladncl.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788441410/1000059234_cnfmol.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788441410/1000059224_rta470.jpg",
          },
        ],
        heading: "Visibile Gold",
      },
      {
        type: "ImageGallery",
        galleryType: "mosaic",
        images: [
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788098197/LittleFortMap_aris_geochem_Zn_v1_ibtx77.png",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788098192/LittleFortMap_aris_geochem_Au_v1_nxlyzw.png",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788098182/LittleFortMap_aris_geochem_Pb_v1_gjhhzn.png",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788098178/LittleFortMap_aris_geochem_Cu_v1_uthppj.png",
          },
        ],
        heading: "2026 SAMPLING RESULTS PENDING!",
      },
      {
        heading: "Claim Access & Site Video",
        type: "paragraph",
        content: "",
        VideoLinks: [
          {
            title: "Little Fort Drone Survey & Site Access Video",
            description: "Aerial survey and property access overview.",
            googleDriveUrl:
              "https://drive.google.com/file/d/1ZouSU5N_rsUK0T9h5YQsqk8glwFxTpwr/view",
          },
          {
            title: "Claim Access / Terrain (Video)",
            youtubeUrl: "https://www.youtube.com/watch?v=hjHXPOPyptg",
          },
        ],
      },
      {
        type: "SimpleImage",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788098185/image_1_u1k6cf.png",
      },
      {
        heading: "Outcrop Field Photos & Topography",
        type: "ImageGallery",
        galleryType: "mosaic",
        images: [
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229476/WhatsApp_Image_2026-08-18_at_5.45.12_AM_3_kdljzd.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787245447/WhatsApp_Image_2026-08-20_at_5.44.00_PM_clzcnk.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229479/WhatsApp_Image_2026-08-18_at_5.45.12_AM_2_ifnwvh.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229480/WhatsApp_Image_2026-08-18_at_5.45.12_AM_p4ixn6.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229479/WhatsApp_Image_2026-08-18_at_5.47.59_AM_1_eeqjhs.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229479/WhatsApp_Image_2026-08-18_at_5.45.12_AM_1_fxzcbs.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229478/WhatsApp_Image_2026-08-18_at_5.45.11_AM_4_cbaogr.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229478/WhatsApp_Image_2026-08-18_at_5.45.12_AM_5_bidnbl.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229478/WhatsApp_Image_2026-08-18_at_5.45.11_AM_1_v8s3r6.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229477/WhatsApp_Image_2026-08-18_at_5.45.11_AM_a6zdhd.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229477/WhatsApp_Image_2026-08-18_at_5.45.11_AM_2_dam7pe.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229476/WhatsApp_Image_2026-08-18_at_5.45.12_AM_4_v3t7u5.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229476/WhatsApp_Image_2026-08-18_at_5.47.59_AM_bwrgrg.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787229475/WhatsApp_Image_2026-08-18_at_5.45.11_AM_3_jsslcq.jpg",
          },
        ],
      },
      {
        type: "ImageGallery",

        images: [
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788100692/WhatsApp_Image_2026-08-28_at_7.17.34_PM_tm5kdo.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788100692/WhatsApp_Image_2026-08-28_at_7.17.27_PM_ar8n5h.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788100688/WhatsApp_Image_2026-08-28_at_7.17.59_PM_ibrech.jpg",
          },
        ],
      },
      {
        heading: "Mineral & Geological Rock Samples",
        type: "ImageGallery",
        galleryType: "masonry",
        images: [
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231691/LFCA-005_105757_hw4vfo.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231691/UNK_105754_n3qdtk.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231690/UNK_105753_t0y2pg.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231687/LFCA-009_105761_lffztl.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231684/LFCA-004_105756_jxuvy2.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231681/LFCA-003_105755_sii32v.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231679/LFCA-010_105763_srmwe6.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231674/LFCA-007_105759_dz5eyj.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231668/LFCA-009B_105762_zfd7wl.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231663/LFCA-006_105758_nkscit.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231650/LFCA-008_105760_mnmajk.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231650/LFCA-002_UNK_ytrnj5.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231649/LFCA-002_105752_fg6nh4.jpg",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787231639/LFCA-001_105751_wvvjaf.jpg",
          },
        ],
      },
      {
        heading: "Mineral & Geological Sample Log",
        type: "table",
        caption:
          "Field sample locations, UTM coordinates (Zone 10), sample types, and lithological descriptions for Little Fort Claim #1106809.",
        headers: [
          "No",
          "Location ID",
          "Sample ID",
          "X",
          "Y",
          "Z",
          "Sample Type",
          "Description",
        ],
        rows: [
          [
            "1",
            "LFCA-001",
            "105751",
            "690126.41",
            "5709763.121",
            "1119.433105",
            "Rock",
            "Sample from outcrop of vuggy quartz vein within Oxidized outcrop, greenish basaltic host rock, 5 vein per meter, average 1-2 cm thick, trace sulphide",
          ],
          [
            "2",
            "LFCA-002",
            "105752",
            "690180.947",
            "5709872.72",
            "1123.411621",
            "Rock",
            "Sample of float of highly oxidized greenish basaltic host rock, sphalerite and trace galena",
          ],
          [
            "3",
            "LFCA-003",
            "105755",
            "690251.202",
            "5710647.169",
            "1108.560791",
            "Rock",
            "Sample of float of highly silicified greenish rock, coarse pyrite along the quartz string",
          ],
          [
            "4",
            "LFCA-004",
            "105756",
            "690236.38",
            "5710708.965",
            "1113.407471",
            "Rock",
            "Sample of float of very dense banded sulphide rock, disseminated coarse pyrite up to 7%, cut by segmented quartz vein",
          ],
          [
            "5",
            "LFCA-005",
            "105757",
            "689596.755",
            "5709601.241",
            "1155.255127",
            "Rock",
            "Sample of outcrop silicified greenish schist, found boudinage layer, disseminated fine pyrite 1-3%, trace purplish chalcocite?",
          ],
          [
            "6",
            "LFCA-006",
            "105758",
            "688737.029",
            "5710078.247",
            "1157.377563",
            "Rock",
            "Sample of float mineralized white color sandstone, disseminated fine pyrite 3-5%, abundance pyrite along the oxidized hairline fracture",
          ],
          [
            "7",
            "LFCA-007",
            "105759",
            "689727.817",
            "5709773.705",
            "1144.42041",
            "Rock",
            "Sample of sub-outcrop quartz vein with milky to banded texture, cut greenish brecciated proprylitic altered, staining of black metallic mineral",
          ],
          [
            "8",
            "LFCA-008",
            "105760",
            "688641.829",
            "5709777.767",
            "1093.07312",
            "Rock",
            "Sample of float greenish oxidized rock, disseminated pyrite up to 3%",
          ],
          [
            "9",
            "LFCA-009",
            "105761",
            "688337.489",
            "5709999.275",
            "1149.799805",
            "Rock",
            "Sample of sub-outcrop highly altered metallic sulphide rock, disseminated pyrite up to 3%",
          ],
          [
            "10",
            "LFCA-009B",
            "105762",
            "688334.991",
            "5709999.182",
            "1153.518311",
            "Rock",
            "Sample of sub-outcrop highly altered metallic sulphide rock, disseminated pyrite up to 3%",
          ],
          [
            "11",
            "LFCA-010",
            "105763",
            "689616.73",
            "5710132.301",
            "1181.739502",
            "Rock",
            "Sample of sub-outcrop at small creek, source potentially close, highly altered, disseminated pyrite up to 3%",
          ],
          ["12", "LFCA-011", "105754", "TBD", "TBD", "TBD", "Rock", "TBD"],
          ["13", "LFCA-012", "105753", "TBD", "TBD", "TBD", "Rock", "TBD"],
          [
            "14",
            "LFCA-002B",
            "105752",
            "690180.947",
            "5709872.72",
            "1123.411621",
            "Rock",
            "TBD",
          ],
        ],
      },
      {
        heading:
          "Little Fort Polymetallic Claim #1106809 - Little Fort, B.C (1 hr drive north of Kamloops)",
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/1.jpg",
        imageCaption: "",
        links: [
          {
            textPreview: "#1106809",
            description:
              "View mineral tenure details on Mineral Titles Online BC",
            url: "https://www.mtonline.gov.bc.ca/mtov/tenureDetailExecute.action?tenureNumberIDParam=1106809",
          },
        ],
      },
      {
        heading:
          "My own claim that I own myself is highly prospective and is for sale. Attached is a PowerPoint report on it (also uploaded here)",
        type: "bullet_list",
        content: [
          "Little Fort Polymetallic claim # 1106809 (good to March 19, 2032) - 362 hectares",
          "“Excellent VMS Potential” according to prospector who found prospect on claim (Robert Bourdon with Ministry of Mines)",
          "Surrounded by New Gold - drilled for 4 grams per ton over 3 metres previously.",
          "I found a copper-zinc anomaly on my claim from review of historical work!",
        ],
      },
      {
        heading:
          "Adamson Geomatics research identified a previously located mapped 10km long copper-zinc anomaly identified in 1999 by the Ministry of Mines and two respected prospectors.",
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/2.jpg",
      },
      {
        type: "PdfDocuments",
        heading: "Little Fort Geological Reports (Historical)",
        documents: [
          {
            fileUrl: "/images/projects/British-Columbia/Little Fort Report.pdf",
            fileName: "Little Fort Report.pdf",
            description:
              "Click below to download the report on the Little Fort claim.",
          },
          {
            fileUrl:
              "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788513385/LittleFortProspectorReport_yki5og.pdf",
            fileName: "LittleFortProspectorReport.pdf",
            description: "Little Fort Prospector Report.",
          },
          {
            fileUrl:
              "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788513385/ProspectingBCGS_OF2002-04_lfevhe.pdf",
            fileName: "ProspectingBCGS_OF2002-04.pdf",
            description: "BCGS Open File 2002-04 — Prospecting report.",
          },
          {
            fileUrl:
              "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788513385/PF883589_LittleFortReport_apsqgd.pdf",
            fileName: "PF883589_LittleFortReport.pdf",
            description: "PF883589 Little Fort geological report.",
          },
          {
            fileUrl:
              "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788513385/LittleFortReport_20250916_ksli7s.pdf",
            fileName: "LittleFortReport_20250916.pdf",
            description: "Little Fort Report (September 2025).",
          },
        ],
      },
    ],
  }, // end of Little Fort Polymetallic Claim
  // California
  {
    id: "sk-006",
    title: "California",
    summary: "Patented California Gold Mine",
    region: "California, USA",
    image:
      "https://media-cdn.tripadvisor.com/media/photo-c/1280x250/0f/5d/30/94/san-bernardino-national.jpg",
    coordinates: [36.7783, -119.4179],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Gold"],
    quickFacts: [
      { label: "Type", value: "Patented Gold Mine" },
      { label: "District", value: "Rand Mining District" },
      { label: "AREA (HECTARES)", value: "950,00" },
      { label: "COMMODITY", value: "Gold (Au)" },
    ],
    sections: [
      {
        type: "paragraph",
        heading: "Patented California Gold Mine:",
        content: "",
      },
      {
        heading: "Sante Fe Mine - Rand Mining District, California",
        type: "SimpleImage",
        image:
          "/images/projects/California/DaveTwp45N_8W_20250713_page-0001.jpg",
        imageCaption: "California - DaveTwp45N_8W_20250713",
      },
      {
        type: "paragraph",
        content: "Gold grades of up to 0.1 oz/ton! (3.19 grams/ton).",
      },
      {
        heading: "California Property Maps & Field Photos",
        type: "ImageGallery",
        galleryType: "mosaic",
        images: [
          {
            src: "/images/projects/California/1.png",
            alt: "santa fe 2 gold mine",
          },
          {
            src: "/images/projects/California/LarryTwp9N_4W_GM1_GM60areamap_page-0001.jpg",
            alt: "LarryTwp9N_4W_GM1_GM60areamap",
          },
          {
            src: "/images/projects/California/2.png",
          },
        ],
      },
      {
        type: "SimpleImage",
        image: "/images/projects/California/LP_GeologyGreenMtn_20251214.jpg",
      },
      {
        heading: "Project Documentation",
        type: "PdfDocuments",
        documents: [
          {
            fileUrl:
              "/images/projects/California/LP_Gold Potential of the Green Mtn Project Area_20251230_v2.pdf",
            fileName:
              "LP_Gold Potential of the Green Mtn Project Area_20251230_v2.pdf",
            description: "Click below to download the official mapping report.",
          },
          {
            fileUrl:
              "/images/projects/California/LP_Gold Potential of the Green Mtn Project Area_v2_20251218.pdf",
            fileName:
              "LP_Gold Potential of the Green Mtn Project Area_v2_20251218.pdf",
            description: "Click below to download the official mapping report.",
          },
        ],
      },
    ],
  },
  // Finland
  {
    id: "sk-007",
    title: "Finland",
    summary: "Promising Finland gold project",
    region: "Finland",
    image:
      "https://images.squarespace-cdn.com/content/v1/6113853c291f13180a11ed5d/1631252734076-TZROH5G12PYEFY7OWPN8/unsplash-image-oF7hh97lVqA.jpg",
    coordinates: [61.9241, 25.7482],
    isForSale: false,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Gold", "Investment"],
    quickFacts: [{ label: "Commodity", value: "Gold" }],
    sections: [
      {
        heading: "European Mining Projects",
        type: "paragraph",
        content:
          "As of August 2024, I am brokering a deal for a client who is seeking investors in a promising gold project in Finland. If you are interested in reviewing the presentation and connecting with the executive team, please email chris@miningpropertymaps.com.",
      },
      {
        heading: "Finland",
        type: "SimpleImage",
        image: "/images/projects/Europe/1.png",
        imageCaption: "Promising Finland gold project",
      },
    ],
  },
  // Manitoba
  {
    id: "sk-008",
    title: "Manitoba",
    summary: "Manitoba",
    region: "Manitoba, Canada",
    image:
      "https://natureconservancy-h.assetsadobe.com/is/image/content/dam/tnc/nature/en/photos/m/a/manitoba-andre-brandt.jpg?crop=0%2C7%2C2048%2C1075&wid=1200&hei=630&scl=1.7066666666666668",
    coordinates: [56.1304, -106.3468],
    isForSale: false,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Prospecting", "Geology"],
    quickFacts: [
      { label: "Type", value: "Prospecting Map" },
      { label: "Region", value: "Manitoba" },
    ],
    sections: [
      {
        heading: " Prospecting Maps",
        type: "SimpleImage",
        image: "/images/projects/Manitoba/1.webp",
        imageCaption: "Manitoba geology",
      },
    ],
  },
  // Nevada
  {
    id: "sk-009",
    title: "Nevada",
    summary: "Nevada Project For Sale & Seeking Investors!",
    region: "Nevada, USA",
    image:
      "https://images.unsplash.com/photo-1614823498916-a28a7d67182c?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [38.8026, -116.4194],
    isForSale: false,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Gold", "Silver"],
    quickFacts: [
      { label: "Commodity", value: "Gold (Au), Silver (Ag)" },
      { label: "AREA (HECTARES)", value: "3 116,00" },
      { label: "Status", value: "Seeking Investors" },
    ],
    sections: [
      {
        heading: "Nevada Project For Sale & Seeking Investors!",
        type: "paragraph",
        content:
          "We completed mapping for a client who acquired property in between Newmont and Barrick on the prolific Cortez trend.",
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Nevada/13N 45E Grouped Geology (1)_page-0001.jpg",
      },
      {
        heading: "High grade Nevada gold project for sale",
        type: "paragraph",
        image: "/images/projects/Nevada/1.png",
        content:
          "Disco Zone High Grade Discovery contains intercepts of over 15 g/t over 2m+ widths!",
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Nevada/KM_Nevada_Northumberland_13N 45E Full Geology_20251214_page-0001.jpg",
      },
      {
        heading: "Nevada BLM Mapping",
        type: "paragraph",
        image: "/images/projects/Nevada/2.jpg",
        imageCaption: "Nevada claim map",
        content:
          "Adamson Geomatics can assist with mapping requests for any U.S states including Nevada. Below is an example locating a property area in BLM land sections.",
      },
      {
        type: "ImageGallery",
        images: [
          {
            src: "/images/projects/Nevada/CT_Northumberland Open Sections_Updated_20260108_page-0001.jpg",
            alt: "Nevada geology map",
          },
          {
            src: "/images/projects/Nevada/CT_Northumberland Land Agency Overview V2_20260115_page-0001.jpg",
            alt: "Nevada geology map",
          },
          {
            src: "/images/projects/Nevada/CT_Fourmile Open Sections_20260107_page-0001.jpg",
            alt: "Nevada geology map",
          },
        ],
      },
      {
        heading: "Fourmile Area Geology & Staking Priority Ranking",
        type: "bullet_list",
        content: [
          "1. Geologic Context The project area lies within the Cortez Trend, a world-class Carlin-type gold belt characterized by favorable carbonate and siliceous sedimentary host rocks, strong structural preparation, and proximity to deposits such as Pipeline, Cortez Hills, Goldrush, and Fourmile",
          "2. Geological Data Used • Bedrock geology polygons and legend supplied by the client. • Regional structural and stratigraphic framework interpreted from client GIS layers.",
          "3. Ranking Methodology Only sections classified as open or conditionally open in the land-status review were considered. Ranking criteria included host-rock favorability, proximity to known mineralized trends, adjacency to existing claim blocks, inferred structural continuity, and land-status confidence.",
          "4. Tier 1 - Highest Priority (Low Land-Status Risk) T28N R49E:  Sections 22, 23, 24, 25, 26, 27, 28, 29",
          "5. Tier 2 - Moderate Priority (Conditional Open) T27N R49E:  Section 27 T28N R49E:  Sections 18, 19, 30, 35, 36",
          "6. Tier 3 - Conceptual Targets T28N R48E:  Sections 3, 4, 9, 11, 13, 15, 17, 23, 25, 29 T26N R50E:  Sections 2, 3, 4, 9, 10, 13, 14, 23, 24, 36",
          "7. Notes and Limitations Geological ranking does not imply economic mineralization. Tier 2 and Tier 3 sections carry  increased uncertainty and should be considered secondary opportunities pending additional land-status and geological verification",
          "8. References USGS data base for bedrock geology BLM MLRS Mining Claims Listings and BLM GLO Patent Records.",
        ],
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Nevada/KM_Nevada mapping Staking OverviewMap_20251219_page-0001.jpg",
      },

      {
        type: "ImageGallery",
        heading: "Nevada Geology Maps",
        images: [
          {
            src: "/images/projects/Nevada/13N 45E Grouped Geology (1)_page-0001.jpg",
            alt: "13N 45E Grouped Geology",
          },
          {
            src: "/images/projects/Nevada/Barrick's Fourmile BLM Updated_page-0001.jpg",
            alt: "Barrick's Fourmile BLM",
          },
          {
            src: "/images/projects/Nevada/Barrick's Fourmile Claimants Add 1_page-0001.jpg",
            alt: "Barrick's Fourmile Claimants",
          },
          {
            src: "/images/projects/Nevada/Barrick's Fourmile project Map v2 (1)_page-0001.jpg",
            alt: "Barrick's Fourmile project Map v2",
          },
        ],
      },
      {
        type: "PdfDocuments",
        heading: "Project Documentation",
        documents: [
          {
            fileUrl:
              "/images/projects/Nevada/Northumberland Staking Report (2).pdf",
            fileName: "Northumberland Staking Report (2).pdf",
          },
          {
            fileUrl: "/images/projects/Nevada/T13N+R45E-1.pdf",
            fileName: "T13N+R45E-1.pdf",
          },
          {
            fileUrl:
              "/images/projects/Nevada/Northumberland_Geology_Summaryfinal.pdf",
            fileName: "Northumberland_Geology_Summaryfinal.pdf",
          },
        ],
      },
    ],
  },
  // Newfoundland
  {
    id: "sk-010",
    title: "Newfoundland",
    summary: "Newfoundland",
    region: "Newfoundland, Canada",
    image:
      "https://www.renewcanada.net/wp-content/uploads/2020/10/newfoundland-rural-scaled.jpg",
    coordinates: [53.1327, -57.6629],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Rare Earth Elements"],
    quickFacts: [
      { label: "Type", value: "Claim Block Mapping" },
      {
        label: "Commodity (Rare Earth Elements)",
        value:
          "Sc, Y, La, Ce, Pr, Nd, Pm, Sm, Eu, Gd, Tb, Dy, Ho, Er, Tm, Yb, Lu",
      },
      { label: "AREA (HECTARES)", value: "3 700,00" },
    ],
    sections: [
      {
        heading:
          "Newfound claim claim block mapping for geologist client Greg Davison from Hawkeye Gold.",
        type: "bullet_list",
        content: [
          "Raster data processing",
          "Drill hole coller mapping to help with exploration program",
          "Georefrenced transparent maps which were separate mapping projects.",
        ],
      },
      {
        type: "paragraph",
        image: "/images/projects/Newfoundland/1.webp",
        content: "Claims, Patents and Claim Staking Grid for Project Planning",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Newfoundland/2.jpg",
        imageCaption: "Georeferenced geology map with mineral occurrences",
        heading: "Newfoundland Prospecting Maps",
      },
      {
        type: "paragraph",
        content: "Newfoundland Claims and Iron Occurrences",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Newfoundland/NorthArrowAug30TargetGeol.JPG",
        imageCaption: "North Arrow Aug 30 TargetGeol",
      },
      {
        type: "ImageGallery",
        images: [
          {
            src: "/images/projects/Newfoundland/NorthArrowTarget1.jpg",
            alt: "NorthArrowTarget1",
          },
          {
            src: "/images/projects/Newfoundland/NorthArrowStatusMap.JPG",
            alt: "NorthArrowStatusMap",
          },
        ],
      },
    ],
  },
  // NWT
  {
    id: "nt-011",
    title: "NWT",
    summary: "Lithium & Uranium Prospecting targets in Northern Canada.",
    region: "NWT & Nunavut, Canada",
    image:
      "https://images.unsplash.com/photo-1570669405132-f4771bdf399a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [64.8255, -124.8457],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Lithium", "Uranium", "Prospecting", "Pegmatite"],
    quickFacts: [
      { label: "Commodities", value: "Lithium, Uranium" },
      { label: "Status", value: "Open for Staking" },
      { label: "Region", value: "Northern Canada" },
    ],
    sections: [
      {
        heading: "Lithium & Uranium Prospecting",
        type: "paragraph",
        content:
          "I am able to find lithium and uranium targets in northern Canada. I have found several already that are open for staking. Below are targets I have found. For more information, or for assistance finding more targets, email chris@miningpropertymaps.com",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/NWT/NWTprospectsmap.JPG",
      },
      {
        type: "ImageGallery",
        images: [
          {
            src: "/images/projects/NWT/Pegs1.JPG",
          },
          {
            src: "/images/projects/NWT/PlannedStakingArea2.JPG",
          },
          {
            src: "/images/projects/NWT/Target20230830_2_ortho.JPG",
          },
        ],
      },
      {
        type: "ImageGallery",
        images: [
          {
            src: "/images/projects/NWT/NWT.JPG",
          },
          {
            src: "/images/projects/NWT/NT3114.JPG",
          },
          {
            src: "/images/projects/NWT/Target20230830_2.JPG",
          },
        ],
      },
      {
        type: "ImageGallery",
        heading: "NWT Lithium Target with Pegmatite hosting geology",
        images: [
          {
            src: "/images/projects/NWT/1.jpg",
          },
          {
            src: "/images/projects/NWT/2.jpg",
          },
          {
            src: "/images/projects/NWT/3.webp",
          },
        ],
      },

      {
        heading: "NWT Lithium prospect",
        type: "paragraph",
        content:
          "Open for staking as of June 2024. Contact chris@miningpropertymaps.com for more information.",
      },
      {
        heading: "NWT Propecting Maps",
        type: "SimpleImage",
        image: "/images/projects/NWT/4.jpg",
        imageCaption: "Rankin Inlet Claim and Geology Map",
      },
      {
        heading: "Indigenous Lands Mapping",
        type: "paragraph",
        image: "/images/projects/NWT/5.webp",
        content:
          "I always make sure to map alienations, withdrawn areas, parks and First Nations / Indigenous land areas where exploration is or may be restricted.",
      },
      {
        type: "paragraph",
        content:
          "I can make prospecting maps and find targets for you anywhere in the world. Email chris@miningpropertymaps.com with your project requirements.",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/NWT/6.webp",
      },
      {
        type: "paragraph",
        content:
          "This map is a uranium target I found in the NWT. To see the full sized image, email me at chris@miningpropertymaps.com. I am open to finders fee deals if the area gets staked!",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/NWT/7.png",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/NWT/8.jpg",
      },
    ],
  },
  // Ontario
  {
    id: "sk-012",
    title: "Ontario",
    summary: "Ontario",
    region: "Ontario, Canada",
    image:
      "https://images.unsplash.com/photo-1607388510015-c632e99da586?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [51.2538, -85.3232],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Au", "Cu"],
    quickFacts: [
      { label: "Status", value: "Open for Staking" },
      { label: "Region", value: "Northern Canada" },
      { label: "Area (Hecatars)", value: "10 537" },
    ],
    sections: [
      {
        heading: "Geologic Claim Maps",
        type: "bullet_list",
        content: [
          "Marshall's Corner Project (near Cobalt, Ontario)",
          "High-grade lead mineralization, with values exceeding 5% Pb across all samples.",
          "Significant copper enrichment, with grades up to 1.77% Cu, largely attributed to visible chalcopyrite.",
          "Zinc mineralization locally exceeding 2.1% Zn, further boosting the project’s polymetallic potential.",
          "Host rocks include a diabase sill, which historically serves as a favorable host for structurally controlled, high-grade sulphide veins.",
        ],
      },
      {
        type: "ImageGallery",
        images: [
          {
            src: "/images/projects/Ontario/1.png",
          },
          {
            src: "/images/projects/Ontario/2.png",
          },
        ],
      },
      {
        type: "paragraph",
        image: "/images/projects/Ontario/3.jpg",
        heading:
          "Melchett Lake, Ontario project map made for client Hawkeye Gold & Diamond.",
        content: "",
        links: [
          {
            textPreview: "Hawkeye Gold & Diamond",
            url: "https://hawkeyegold.com/",
          },
        ],
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Ontario/4.jpg",
        imageCaption: "Shabu Lake Claims and Mineral Occurrences",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Ontario/5.jpg",
        imageCaption: "Red Lake Properties with Ultramafics",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Ontario/6.jpg",
      },
      {
        type: "paragraph",
        content:
          "I was the Land Manager for Rubicon Minerals from 2006 – 2011 and have mapped several Ontario gold and lithium targets for clients in 2023 and 2024",
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Ontario/Ontario Tungsten Open Ground_page-0001.jpg",
      },
    ],
  },
  // Quebec,
  {
    id: "sk-013",
    title: "Quebec",
    summary: "Quebec",
    region: "Quebec, Canada",
    image:
      "https://images.unsplash.com/photo-1576771304215-6d4d30f7bb63?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [52.9399, -73.5491],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Lithium"],
    sections: [
      {
        heading: "Geologic claim maps",
        type: "paragraph",
        content:
          "Adamson Geomatics was active mapping James Bay for Osisko Development in 2022 and 2023 and as a consultant during the lithium rush of 2022 and we look for targets in this region periodically.",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Quebec/1.jpg",
        imageCaption: "Map of lithium target and target claims",
      },
      {
        type: "SimpleImage",
        heading: "Prospecting Maps",
        image: "/images/projects/Quebec/2.jpg",
        imageCaption:
          "Greenstone Map showing lithium occurrences in relation to claims",
      },
      {
        type: "ImageGallery",
        images: [
          {
            src: "/images/projects/Quebec/JamesBayAug21_A_page-0001.jpg",
          },
          {
            src: "/images/projects/Quebec/LacEwartGraniticPegmatiteOpen_page-0001.jpg",
          },
          {
            src: "/images/projects/Quebec/LacEwartGraniticPegZoomedGeology_page-0001.jpg",
          },
        ],
      },
      {
        type: "ImageGallery",
        heading: "Map of azimut open ground",
        images: [
          {
            src: "/images/projects/Quebec/mapofazimutopenground/image (2).png",
          },
          {
            src: "/images/projects/Quebec/mapofazimutopenground/image (3).png",
          },
        ],
      },
      {
        type: "SimpleImage",
        heading: "Geology Maps",
        image: "/images/projects/Quebec/3.jpg",
      },
      {
        type: "paragraph",
        content: "Staking Maps of targets along iron formation, Ungaava Bay:",
      },
      {
        type: "SimpleImage",
        heading: "Claim Staking Maps",
        image: "/images/projects/Quebec/4.jpg",
      },
      {
        type: "paragraph",
        content: "Property Sale Map showing property covering iron formation:",
      },
      {
        type: "SimpleImage",
        heading: "Marketing Maps",
        image: "/images/projects/Quebec/5.jpg",
      },
    ],
  },
  //Saskatchewan
  {
    id: "sk-014",
    title: "Saskatchewan",
    summary: "Saskatchewan",
    region: "Saskatchewan, Canada",
    image:
      "https://images.unsplash.com/photo-1599861807502-0341592902f6?q=80&w=1299&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [52.9399, -106.4509],
    isForSale: false,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Uranium", "Saskatchewan"],
    quickFacts: [
      { label: "Commodity", value: "Uranium" },
      { label: "Region", value: "Saskatchewan" },
    ],
    sections: [
      {
        heading: "Uranium Target Mapping",
        type: "paragraph",
        content:
          "Adamson Geomatics has found several uranium targets in Saskatchewan. Below is an example of a target I found in the Athabasca Basin.",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Saskatchewan/1.png",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Saskatchewan/2.jpg",
      },
    ],
  },
  // Chile
  //   {
  //     id: "sk-015",
  //     title: "Chile",
  //     summary:
  //       "Copperman - Giant copper porphyry systems confirmed with drilling next to the Escondida and Collahuasi mines!",
  //     region: "Chile",
  //     image:
  //       "https://images.unsplash.com/photo-1490782300182-697b80ad4293?q=80&w=1227&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //     coordinates: [-35.6751, -71.543],
  //     isForSale: true,
  //     date: "2024-08-01",
  //     author: "Adamson Geomatics",
  //     contactEmail: "chris@miningpropertymaps.com",
  //     tags: ["Copper"],
  //     quickFacts: [
  //       { label: "Commodity", value: "Copper" },
  //       { label: "Status", value: "Seeking Investors" },
  //     ],
  //     sections: [
  //       {
  //         heading:
  //           "Copperman - Giant copper porphyry systems confirmed with drilling next to the Escondida and Collahuasi mines!",
  //         type: "paragraph",
  //         content: `
  // Escondida is the largest copper mine globally owned by BHP and Rio Tinto located in Chile's Atacama Desert

  // Copperman is a mineral holding company formed to develop three prospective Chilean porphyry targets.

  // Copperman's La Poderosa and Raiya projects are located on the Western Fissure Fault connecting the Collahuasi, El Abra and Chuquicamata mines.

  // Copperman's Luna project is located on the FSV Fault shared by the Escondida mine.
  // `,
  //         links: [
  //           {
  //             textPreview: "Copperman website",
  //             url: "https://www.copperman.com/",
  //           },
  //           {
  //             textPreview: "Escondida",
  //             url: "https://en.wikipedia.org/wiki/Minera_Escondida",
  //           },
  //         ],
  //       },
  //       {
  //         type: "SimpleImage",
  //         image: "/images/projects/Chile/1.png",
  //       },
  //       {
  //         type: "bullet_list",
  //         heading: "SEEKING QUALIFIED INVESTORS",
  //         content: [
  //           "$17 MILLION INVESTED TO-DATE",
  //           "COMPANY ESTABLISHED IN 2011 BY A PROVEN MANAGEMENT TEAM AND BLUE CHIP BOARD OF DIRECTORS",
  //         ],
  //       },
  //       {
  //         type: "paragraph",
  //         content: `
  // 8500 METRES OF DRILLING COMPLETED - Location of copper porphyry area narrowed down based on drilling done so far. Copperman Exploration team is gaining information on likely location of deposit. Needs to be confirmed with more drilling.
  //           `,
  //         VideoLinks: [
  //           {
  //             title: "LA PODEROSA PROJECT VIDEO SUMMARY",
  //             vimeoUrl: "https://vimeo.com/825643151/f3427bc243?fl=pl&fe=sh",
  //           },
  //           {
  //             title: "LUNA PROJECT SUMMARY",
  //             vimeoUrl: "https://vimeo.com/993596847/a8fa78731b?ts=0&share=copy",
  //           },
  //           {
  //             title: "COPPERMAN CEO PRESENTATION",
  //             vimeoUrl: " https://vimeo.com/832317641/9e0b12f992",
  //           },
  //         ],
  //       },
  //       {
  //         type: "paragraph",
  //         content: `
  // FULL PRESENTATION & TECHNICAL REPORTS AVAILABLE (43-101 format) upon request (NDA required)

  // Chile is the largest producer of copper globally from the Antofagasta Region, which produces circa 30% of global copper, including 64% of US copper, from 16 Giant copper mines situated in the Antofagasta Desert Region of Chile.

  // Email chris@miningpropertymaps.com if you are a qualified investor, or working on behalf of one, to connect with project owner
  //         `,
  //       },
  //       {
  //         type: "bullet_list",
  //         heading: "Colombian high grade gold project!",
  //         content: [
  //           "Most holes of recent drill program intercepted high grade gold",
  //           "18.35 g/t Au over 2.77m and 9.29 g/t Au over 1.92m",
  //         ],
  //       },
  //       {
  //         type: "SimpleImage",
  //         image: "/images/projects/Chile/2.png",
  //         imageCaption: "Colombian high grade gold project",
  //       },
  //     ],
  //   },
  // Brazil
  {
    id: "sk-016",
    title: "Brazil",
    summary: "Brazilian Claim Staking Maps:",
    region: "Brazil",
    image:
      "https://i.guim.co.uk/img/media/ab3af563226dcfb144cbc8e919f39f3897233d64/0_68_2000_1200/master/2000.jpg?width=1200&height=900&quality=85&auto=format&fit=crop&s=b515b60106a04e953bceff784c5697f7",
    coordinates: [-14.235, -51.9253],
    isForSale: false,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Claim Staking", "Brazil"],
    sections: [
      {
        type: "SimpleImage",
        image: "/images/projects/Brazil/1.jpg",
        heading: "Brazilian Claim Staking Maps",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Brazil/2.jpg",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Brazil/3.jpg",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Brazil/4.jpg",
        heading: "Brazil Prospecting Maps",
        imageCaption: "Brazil Li Claim Target",
      },
    ],
  },
  // Wyoming
  {
    id: "sk-017",
    title: "Wyoming",
    summary: "Wyoming Thorium Prospecting using GIS",
    region: "Wyoming",
    image:
      "https://images.unsplash.com/photo-1610687660051-9fe41058f9b8?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [43.075, -107.291],
    isForSale: false,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Mining Claims", "Wyoming"],
    sections: [
      {
        type: "SimpleImage",
        image: "/images/projects/Wyoming/1.png",
        heading: "Wyoming Thorium Prospecting using GIS",
        imageCaption: "Identification of Wyoming thorium target",
      },
      {
        type: "PdfDocuments",
        heading: "Mining Claim Customer Information",
        documents: [
          {
            fileUrl:
              "/images/projects/Wyoming/BLM_06_0220N_0710W - Halleck - BURGEX INC - 20250925.pdf",
          },
        ],
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Wyoming/ClaimsWyoming.JPG",
        imageCaption: "claims location array interactive map service",
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Wyoming/WyomingHalleckCrk_20250906_page-0001.jpg",
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Wyoming/WyomingHalleckCrk_20250927_page-0001.jpg",
      },
    ],
  },
  // Yukon
  {
    id: "sk-018",
    title: "Yukon",
    summary: "Yukon Prospecting Maps",
    region: "Yukon, Canada",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [60.7212, -135.0568],
    isForSale: false,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Prospecting", "Yukon", "Gold"],
    subProjectIds: ["sub-003"],
    sections: [
      {
        type: "paragraph",
        heading: "Yukon Prospecting Maps",
        content: `Yukon claim maps I made for clients to identify targets`,
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Yukon/Yukon with Historical Claims_pages-to-jpg-0001.jpg",
        imageCaption: "Yukon Tungsten Open Ground",
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Yukon/Yukon Tungsten Open Ground 2_page-0001.jpg",
        imageCaption: "Yukon Tungsten Open Ground",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Yukon/1.jpg",
        imageCaption: "Yukon Claim Map Snowline Gold Corp",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Yukon/2.jpg",
        imageCaption: "Yukon Claim Map Snowline Gold Corp",
      },
      {
        type: "SimpleImage",
        image: "/images/projects/Yukon/3.jpg",
      },
    ],
  },
  // Utah
  // {
  //   id: "sk-019",
  //   title: "Utah",
  //   summary: "Utah Prospecting Maps",
  //   region: "Utah, USA",
  //   image:
  //     "https://images.unsplash.com/photo-1434730737257-3e97ad16f4b6?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   coordinates: [39.321, -111.0937],
  //   isForSale: false,
  //   author: "Adamson Geomatics",
  //   contactEmail: "chris@miningpropertymaps.com",
  //   tags: ["Prospecting", "Utah"],
  //   sections: [
  //     {
  //       type: "SimpleImage",
  //       heading: "Quantum Utah Staking Layout",
  //       imageCaption: "Quantum Utah Staking Layout 2025117",
  //       image:
  //         "/images/projects/Utah/Quantum_UtahStakingLayout_2025117_page-0001.jpg",
  //     },
  //     {
  //       type: "SimpleImage",
  //       imageCaption: "Quantum Utah Staking Layout 2025129",
  //       image:
  //         "/images/projects/Utah/Quantum_UtahStakingLayout_2025129_page-0001.jpg",
  //     },
  //   ],
  // },
  // nunavut
  {
    id: "sk-020",
    title: "Nunavut",
    summary: "Nunavut Prospecting Maps",
    region: "Nunavut, Canada",
    image:
      "https://images.unsplash.com/photo-1611877667635-8b10d0d7171d?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [63.75, -95.0],
    isForSale: false,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Prospecting", "Nunavut"],
    sections: [
      {
        type: "SimpleImage",
        image:
          "/images/projects/Nunavut/055MNW0038_Shane Lake Project - Ms Claims_page-0001.jpg",
      },
      {
        type: "ImageGallery",
        images: [
          {
            src: "/images/projects/Nunavut/065JNE0019_Nip, Rev (Noranda Expln.)_page-0001.jpg",
            alt: "065JNE0019 Nip, Rev (Noranda Exploration)",
          },
          {
            src: "/images/projects/Nunavut/065JNW0006_Rib & Fst (Noranda)_page-0001.jpg",
            alt: "065JNW0006 Rib & Fst (Noranda)",
          },
          {
            src: "/images/projects/Nunavut/065NSE0001_Outlet Bay_page-0001.jpg",
            alt: "065NSE0001 Outlet Bay",
          },
          {
            src: "/images/projects/Nunavut/065OSE0003_Nutarawit Lake_page-0001.jpg",
            alt: "065OSE0003 Nutarawit Lake",
          },
          {
            src: "/images/projects/Nunavut/066GSE0001_Lost Lake Deep Rose Project_page-0001.jpg",
            alt: "066GSE0001 Lost Lake Deep Rose Project",
          },
          {
            src: "/images/projects/Nunavut/066GSE0002_Naujatuuk Lake Deep Rose (Sandhills Project)_page-0001.jpg",
            alt: "066GSE0002 Naujatuuk Lake Deep Rose (Sandhills Project)",
          },
        ],
      },
    ],
  },
  // Barkerville
  {
    id: "sk-021",
    title: "Barkerville",
    summary: "Barkerville Prospecting Maps",
    region: "Barkerville, Canada",
    image:
      "https://images.unsplash.com/photo-1720132698702-bb798823dd4e?q=80&w=1317&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [53.0881, -121.5133],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Prospecting", "Barkerville"],
    sections: [
      {
        type: "paragraph",
        heading: "Barkerville Prospecting Maps",
        content: `Barkerville claim maps I made for clients to identify targets`,
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Barkerville/BGM_Ownership_DRAFT_r11_page-0001.jpg",
      },
      {
        type: "ImageGallery",
        images: [
          {
            src: "/images/projects/Barkerville/BGM_Ownership_DRAFT_r1 2-3_page-0001.jpg",
            alt: "Barkerville Claim Map 1",
          },
          {
            src: "/images/projects/Barkerville/BGM_Ownership_DRAFT_r1 2-3_page-0002.jpg",
            alt: "Barkerville Claim Map 2",
          },
          {
            src: "/images/projects/Barkerville/BGM_Ownership_DRAFT_r1 4-5_page-0001.jpg",
            alt: "Barkerville Claim Map 2",
          },
          {
            src: "/images/projects/Barkerville/BGM_Ownership_DRAFT_r1 4-5_page-0002.jpg",
            alt: "Barkerville Claim Map 2",
          },
        ],
      },
      {
        type: "SimpleImage",
        heading: " Barkerville Map",
        image: "/images/projects/Barkerville/BARKERVILLE_MAP_03MAR26.jpg",
      },
      {
        type: "SimpleImage",
        heading: "SM Barkerville Placers Map",
        image:
          "/images/projects/Barkerville/SM_BarkervillePlacers_20251115_page-0001.jpg",
      },
      {
        type: "PdfDocuments",
        heading: "Project Documentation",
        documents: [
          {
            fileUrl:
              "/images/projects/Barkerville/geologicSummaryOfBarkervilleClaims.pdf",
            fileName: "geologicSummaryOfBarkervilleClaims.pdf",
          },
        ],
      },
    ],
  },
  // Lexington
  {
    id: "sub-002",
    title: "Lexington",
    summary: "Lexington Prospecting Maps",
    region: "Lexington, Canada",
    type: "subproject",
    parentProjectId: "bc-005",
    image:
      "https://storyofbutte.org/files/fullsize/2355ddedbdb16da41ad8289a7fcee3a3.jpg",
    coordinates: [33.98154, -81.23621],
    isForSale: false,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Prospecting", "Lexington"],
    sections: [
      {
        type: "paragraph",
        heading: "GEOLOGICAL MAP OF LEXINGTON PROPERTY",
        content: `Lexington claim maps I made for clients to identify targets`,
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Lexington/Lexington_GeologicalMap_20251221_v2-1.jpg",
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Lexington/Lexington_GeologicalMap_20251221_v2-2.jpg",
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Lexington/Lexington_GeologicalMap_20251221_v2-3.jpg",
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Lexington/Lexington_GeologicalMap_20251221_v2-4.jpg",
      },
      {
        type: "SimpleImage",
        image:
          "/images/projects/Lexington/Lexington_GeologicalMap_20251221_v2-5.jpg",
      },
    ],
  },
  // Texas
  {
    id: "sk-023",
    title: "Texas",
    summary: "Texas Mineral Claims and Occurences Mapping",
    region: "Texas, USA",
    image:
      "https://plus.unsplash.com/premium_photo-1690522330262-5bdf16b17e26?q=80&w=749&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    coordinates: [31.0545, -97.5635],
    isForSale: false,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: ["Mineral Claims", "Texas"],
    sections: [
      {
        type: "SimpleImage",
        heading: "Mineral Claims And occurences Round Top Mine",
        image:
          "/images/projects/Texas/Round Top V1.1 Scale 1_50000 _page-0001.jpg",
      },
    ],
  },
  // Cripple Creek Alaska
  {
    id: "sk-024",
    title: "Cripple Creek, Alaska",
    summary: "Cripple Creek, Alaska Prospecting Maps",
    region: "Cripple Creek, Alaska, USA",
    image:
      "https://fayranches.com/wp-content/uploads/2024/09/beaver-dam-alaska-cripple-creek-gold-mine.jpg",
    coordinates: [63.6091, -156.1356],
    isForSale: true,
    quickFacts: [
      { label: "Commodity", value: "Gold" },
      { label: "Status", value: "For Sale" },
      { label: "Region", value: "Alaska, USA" },
      { label: "Area (Acres)", value: "1,640± ACRES" },
    ],
    sections: [
      {
        type: "SimpleImage",
        heading: "Mineral Claims And occurences Round Top Mine",
        image:
          "https://fayranches.com/wp-content/uploads/2024/09/bear-hunting-trips-alaska-cripple-creek-gold-mine-e1726179144750.jpg",
      },
      {
        type: "SimpleImage",
        heading: "Mineral Claim #815 — Campbell (136.19 hectares)",
        image: "/images/projects/Alaska/Screenshot 2026-06-12 144530.png",
      },
      {
        type: "SimpleImage",
        heading: "Mineral Claim #816 — Campbell Creek (	427.99 hectares)",
        image: "/images/projects/Alaska/Screenshot 2026-06-12 141901.png",
      },
      {
        type: "paragraph",
        heading: "Property Overview",
        content: `
Cripple Creek Gold Mine, situated deep within Alaska’s untamed wilderness, offers a rare opportunity for both gold miners and gold investors or as a dual-purpose gold mine in the summer and hunting camp in the fall. Located roughly 46 miles north/northwest of McGrath, this expansive property is within the Innoko Mining District, spanning 1,640± acres at the confluence of Bear Creek and Cripple Creek, which flows into Graham Creek and extends to Colorado Creek. The site is comprised of 72 unpatented claims.

With a rich history of gold mining in this area dating back to 1917, the Alamin Mining Corporation acquired or leased these mining claims forming the Cripple Creek Gold Mine in the early 1980s.  Before that time, some of the claims had been mined by various miners, including Willard “Tex” Gates and his son-in-law Dennis Gould. Cripple Creek Mine has been extensively explored and tested, revealing substantial reserves with overburden depths ranging from 8-15 feet. The seller has drilling information on about 25% of the claims.

The property’s location offers more than just mining potential. The area has an abundance of wildlife, including grizzly and black bears, moose, caribou, wolves, wolverines, and lynx, making it a haven for miners and outdoor enthusiasts.

A 1,600± foot gravel runway provides access to this remote location with room to add another 400’ if needed. The site is equipped with a modern suction dredge, a trommel, and additional mining equipment. Multiple cabins are on-site, including crew bunks, a kitchen cabin, a utility cabin, and a supplies cabin. Numerous pieces of heavy equipment are at the mine, including a JD dozer, a Cat loader, and several others.

The property’s remote location is balanced by its accessibility, with a nearby 6,000’ paved airstrip at McGrath. Whether you’re drawn by the prospect of mining or the allure of Alaska’s wilderness, Cripple Creek Gold Mine presents a unique and compelling investment opportunity.
          `,
      },
      {
        type: "ImageGallery",
        images: [
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/untamed-wilderness-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/alaska-wilderness-tours-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/big-game-species-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/world-class-fishing-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/alaska-bush-plane-access-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/prime-hunting-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/bush-plane-access-alaska-gold-mining-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/bear-creek-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/beaver-dam-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/caribou-hunting-trips-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/mammoth-fossils-alaska-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/metal-shed-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/cripple-creek-investment-alaska-cripple-creek-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/gold-mine-opportunities-alaska-cripple-creek-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/remote-gold-mine-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/ski-adventures-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/vast-gold-mines-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/winding-creek-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/adventure-travel-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/airstrip-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/alaska-hunting-trips-alaska-cripple-creek-gold-mine.jpg",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2024/09/dolly-varden-fishing-alaska-cripple-creek-gold-mine.jpg",
          },
        ],
      },
      {
        type: "bullet_list",
        heading: "Property Facts",
        content: [
          "72 unpatented claims; 1,640± claim acres",
          "Access to the property is by private airstrip, approximately 1,600’ long",
          "Overburden averages 12-15 feet",
          "There are three reports available; the highest indicator of gold amounts is 300,000 ounces",
          "Gates claims are leased by the seller and will be conveyed by the seller at closing",
          "Claims are located on Cripple Creek, Bear Creek, and Graham Creek",
          "Claims are located within the historically productive Innoko Mining District",
          "Located 45 miles NNW of McGrath, Alaska, which offers a 6,000± foot long by 100-foot-wide asphalt runway, offering fuel, lodging, and limited supplies",
          "The property is currently permitted for mining operations, and approximately 90% of the claims in the area remain unmined",
          "Test holes indicate rich gold reserves",
          "Equipment and infrastructure on-site",
        ],
      },
    ],
  },
  // sub project for Yukon Woodchopper Gold Claim
  {
    id: "sub-003",
    title: "Woodchopper Gold Claim",
    summary: "$12,500,000|Circle, Alaska |1,418± ACRES",
    region: "yukon, Alaska",
    type: "subproject",
    isForSale: true,
    parentProjectId: "sk-018",
    image:
      "https://fayranches.com/wp-content/uploads/2023/03/alaska-property-for-sale-woodchopper-gold-claim-Photo-from-NPS-Josh-Spice-1.png",
    coordinates: [65.188135, -151.447157],
    tags: ["Gold"],
    quickFacts: [
      { label: "Type", value: "Claim Block Mapping" },
      {
        label: "Commodity",
        value: "Au",
      },
      { label: "AREA (HECTARES)", value: "3 700,00" },
    ],
    sections: [
      {
        type: "ImageGallery",
        heading: "Project Overview",
        images: [
          {
            src: "https://fayranches.com/wp-content/uploads/2023/03/Charlie-river-fall-colors-alaska-woodchopper-gold-claim-photo-by-NPS-Josh-Spice-e1695657486662.png",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2023/03/Yukon-in-the-fall-alaska-woodchopper-gold-claim-photo-by-NPS-Josh-Spice.png",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2023/03/merging-creeks-alaska-woodchopper-gold-claim-photo-by-NPS-e1695657351848.png",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2023/03/floating-the-river-alaska-woodchopper-gold-claim-ptoto-by-NPS-Josh-Spice.png",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2023/03/Bear-alaska-woodchopper-gold-claim-photo-by-NPS-Jacob-Frank.png",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2023/03/cabin-alaska-woodchopper-gold-claim-photo-by-NPS-Josh-Spice.png",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2023/03/Coal-creek-camp-alaska-woodchopper-gold-claim-photo-by-NPS-Al-Hendricks-Jr.png",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2023/03/Roadhouse-alaska-woodchopper-gold-claim-photo-by-NPS.png",
          },
        ],
      },
      {
        type: "paragraph",
        heading: "Property Overview",
        content: `
The year was 1898. One of the most significant events in Alaska’s history was in full swing, The Klondike-Alaska Gold Rush. The Klondike Gold Rush first began in 1896 when gold was discovered in the Yukon Territory. One of the most prominent areas of the Klondike Gold Rush was the Woodchopper Creek region, which is located about 200 river miles downstream of Dawson City, the epicenter of the gold rush. Woodchopper Creek was, and still is today, an attractive location for miners due to a significant amount of high-grade gold and other valuable minerals.

This offering, “Woodchopper Creek Gold Claim”, consists of a set of 52 claims representing a total of about 1418± acres, with 15 of these claims (about 230± acres) being patented and the remaining 37 claims (about 1188± acres) being unpatented. Located in the Yukon-Koyukuk Borough between the towns of Circle and Eagle, Alaska, the property is an inholding situated within the Yukon-Charley Rivers National Preserve managed by the US National Park Service (NPS). The Property’s 15 patented claims were periodically mined up through the 1980s, whereas the 37 unpatented claims remain undeveloped.

One of the most notable aspects of the Woodchopper Creek Gold Claims is the unique geology of the region. The area is characterized by rugged, mountainous terrain located in the heart of the Tintina Gold Belt. Woodchopper Creek Gold Claim is part of the mixed forest/scrub-shrub permafrost ecosystem of interior Alaska. It is comprised of highland, lowland, wetland, and riparian features that support more than forty wildlife species, including black bear, grizzly bear, caribou, Dall sheep, moose, wolf, and wolverine. These species use the property as either full-time or temporary habitat making the property highly valuable for conservation purposes. The Yukon River supports three species of salmon at this location – coho, Chinook, and chum. Chinook salmon spawn at the mouth of Woodchopper Creek upstream of its confluence with the Yukon River. The lack of wildfire damage in this area enhances the value of the relatively pristine character when compared with neighboring landscapes that have suffered wildfire damage in the recent past.

The Woodchopper Creek Gold Claims have a rich history and remain a significant source of precious metals in the Yukon Territory. The region's unique geology and high-grade ores continue to attract mining operations. The potential for significant profits makes the area a desirable location for both small and large-scale mining operations. While the area presents many challenges, the rewards for successful mining ventures can be substantial
        `,
      },
    ],
  },

  {
    id: "sub-004",
    title: "Mt. McQuillan Property - British Columbia",
    type: "subproject",
    parentProjectId: "bc-005",
    isForSale: true,
    region: "British Columbia, Canada",
    image:
      "https://content.app-sources.com/s/08901972839218532/uploads/Images/quay-9010625.jpg",
    coordinates: [49.109795, -124.606089],
    summary:
      "Historic gold-silver-copper-lead vein property located 15 km SE of Port Alberni, BC.",
    quickFacts: [
      { label: "Property", value: "Mt. McQuillan Property" },
      {
        label: "Location",
        value: "15 km SE of Port Alberni, British Columbia",
      },
      { label: "Area", value: "338.3 ha" },
      { label: "Asking Price", value: "$55000.00 + 2% nsr" },
      { label: "Commodities", value: "Au, Ag, Cu, Pb, Zn" },
    ],
    tags: ["Gold", "Silver", "Copper", "Lead", "Zinc"],
    sections: [
      {
        heading: "Overview",
        type: "paragraph",
        content:
          "The Mt. McQuillan Property covers 338.3 hectares located 15 km southeast of Port Alberni, British Columbia. The property hosts several historic mineral occurrences with documented past production and high-grade sampling results.",
      },
      {
        heading: "Mineral Occurrences",
        type: "bullet_list",
        content: [
          "Gillespie Vein (092F 082) — Historic gold-silver-copper-lead vein. Historic production of 949 tons yielded 8,056 g Au, 43,669 g Ag, 4,244 kg Cu and 12,677 kg Pb. Later sampling returned up to 26.65 g/t Au from dump material.",
          "McQuillan Vein (092F 437) — Shear-hosted quartz vein with pyrite, sphalerite, galena and chalcopyrite. Representative sample assayed 5.5 g/t Au and 20.6 g/t Ag.",
          "Sol B Showing (092F 385) — Three mineralized zones with Au-Ag-Cu-Pb-Zn mineralization. Best reported vein assayed 2.4 g/t Au, 85.7 g/t Ag, 0.24% Cu, 1.95% Pb and 1.1% Zn.",
        ],
      },
      {
        heading: "Historic Production",
        type: "bullet_list",
        content: [
          "Gillespie Vein (092F 082): 949 tons ore mined",
          "Gold: 8,056 g Au",
          "Silver: 43,669 g Ag",
          "Base Metals: 4,244 kg Cu; 12,677 kg Pb",
        ],
      },
      {
        heading: "Exploration Highlights",
        type: "bullet_list",
        content: [
          "Historic underground mining demonstrates the presence of economic-grade mineralization.",
          "1988 drilling intersected 0.20 m grading 0.214 oz/t Au and 9.25 oz/t Ag at the Gillespie Vein.",
          "1990 chip sampling returned 7.33 g/t Au and 317.09 g/t Ag from the Gillespie Vein.",
          "2001 dump sampling returned up to 26.65 g/t Au with elevated Ag, Cu, Pb and Zn.",
          "McQuillan Vein sampling returned 5.5 g/t Au and 20.6 g/t Ag.",
          "Sol B Showing returned assays up to 2.4 g/t Au, 85.7 g/t Ag, 0.24% Cu, 1.95% Pb and 1.1% Zn.",
          "The Sol B mineralization is interpreted as a possible northern extension of the Gillespie mineralized shear.",
        ],
      },
      {
        heading: "Location Map",
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/McQuillan.png",
        imageCaption:
          "Mt. McQuillan Property location, 15 km SE of Port Alberni, BC.",
      },
    ],
  },

  {
    id: "sub-005",
    title: "Lightning Peak Property - British Columbia",
    type: "subproject",
    parentProjectId: "bc-005",
    isForSale: true,
    region: "British Columbia, Canada",
    image: "/images/projects/British-Columbia/lightningPeak.png",
    coordinates: [50.08, -118.61], // TODO: replace with actual lat/long
    summary:
      "746.77-hectare polymetallic silver-lead-zinc vein property comprising six documented BC MINFILE occurrences.",
    quickFacts: [
      { label: "Property", value: "Lightning Peak Property" },
      { label: "Area", value: "746.77 hectares" },
      { label: "Location", value: "British Columbia, Canada" },
      { label: "Purchase Price", value: "CAD $80,000.00" },
      { label: "Royalty", value: "2% NSR" },
      { label: "Commodities", value: "Au, Ag, Pb, Zn, Cu" },
    ],
    tags: ["Gold", "Silver", "Lead", "Zinc", "Copper"],
    sections: [
      {
        heading: "Overview",
        type: "paragraph",
        content:
          "The Lightning Peak Property is a 746.77-hectare mineral claim package comprising six documented BC MINFILE occurrences. The property contains historic precious and base metal occurrences, recognized as a past-producing polymetallic silver-lead-zinc vein system. The package offers an attractive grassroots to advanced exploration opportunity with numerous historically identified mineralized structures that warrant modern exploration upside through modern geological mapping, geochemistry and drilling.",
      },
      {
        heading: "High-Grade Silver Mineralization",
        type: "bullet_list",
        content: [
          "6,600.6 g/t Ag over 0.9 metres (diamond drilling)",
          "2,790 g/t Ag with 1.94% Pb and 3.82% Zn (grab sample)",
          "1,482 g/t Ag with 1.81% Pb and 26.77% Zn (grab sample)",
          "112.93 g/t Ag and 11.48% Zn over 0.7 metres true width (diamond drilling)",
        ],
      },
      {
        heading: "Historic Ore Shipment",
        type: "paragraph",
        content:
          "In 1983, a shipment of 11 tonnes of crude ore reportedly averaged 2,101.6 g/t Silver, 0.05% Copper, 0.50% Lead and 1.10% Zinc.",
      },
      {
        heading: "Favourable Geology",
        type: "paragraph",
        content:
          "Mineralization is hosted in structurally controlled quartz-sulphide veins associated with regional shear zones, a proven setting for high-grade polymetallic deposits.",
      },
      {
        heading: "Exploration & Mineralization",
        type: "paragraph",
        content:
          "Historic exploration identified polymetallic quartz veins hosted within regional shear zones. Documented sulphide minerals include galena, sphalerite, chalcopyrite, pyrite, pyrrhotite and tetrahedrite together with silver-bearing minerals. Historic underground development and prospecting confirmed the presence of economically significant precious- and base-metal mineralization across multiple occurrences. Other documented showings demonstrate similar structurally controlled mineralization, indicating the potential for a district-scale vein system. Although historical prospecting, underground development and surface sampling confirmed mineralization, much of the property has not been systematically evaluated using modern exploration techniques.",
      },
      {
        heading: "Historic Exploration Highlights",
        type: "bullet_list",
        content: [
          "Underground development.",
          "Multiple documented mineral occurrences across the property.",
          "Historic prospecting, mapping and sampling.",
          "Veins remain open along strike and at depth.",
          "Limited modern exploration leaves substantial upside potential.",
        ],
      },
      {
        heading: "Property Outline",
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/lightningPeak.png",
        imageCaption: "Lightning Peak property outline",
      },
      {
        heading: "Site Photos",
        type: "ImageGallery",
        images: [
          {
            src: "/images/projects/British-Columbia/rampaloAdit.png",
            alt: "Rampalo adit",
          },
          {
            src: "/images/projects/British-Columbia/SilverSpotadit.png",
            alt: "Silver Spot adit",
          },
          {
            src: "/images/projects/British-Columbia/Inside the Rampalo adit.png",
            alt: "Inside the Rampalo adit",
          },
          {
            src: "/images/projects/British-Columbia/Silver Spot Tailings.png",
            alt: "Silver Spot tailings",
          },
          {
            src: "/images/projects/British-Columbia/Silver Spot Tailings2.png",
            alt: "Silver Spot Tailings",
          },
        ],
      },
    ],
  },
  {
    id: "sub-006",
    title: "Babs Property - British Columbia",
    type: "subproject",
    parentProjectId: "bc-005",
    isForSale: true,
    region: "British Columbia, Canada",
    image: "/images/projects/British-Columbia/Babs_Map.jpg",
    coordinates: [54.91, -125.06], // TODO: replace with actual lat/long (near Babine Lake, ~9 km from Granisle Mine)
    summary:
      "1,395.70-hectare porphyry copper-gold exploration property within the Babine Lake mining camp, 9 km from the former Granisle Mine.",
    quickFacts: [
      { label: "Property", value: "Babs Property" },
      { label: "Area", value: "1,395.70 hectares" },
      { label: "Location", value: "British Columbia, Canada" },
      { label: "MINFILE", value: "093L 342" },
      { label: "Purchase Price", value: "CAD $120,000.00" },
      {
        label: "Royalty",
        value: "2% NSR (buyback of 1% for CAD $1,000,000.00)",
      },
      { label: "Commodities", value: "Cu, Au, Ag, Mo" },
    ],
    tags: ["Copper", "Gold", "Silver", "Molybdenum", "Porphyry"],
    sections: [
      {
        heading: "Overview",
        type: "paragraph",
        content:
          "The Babs Property is a mineral exploration opportunity located in British Columbia, Canada. The property consists of 6 mineral claims totaling approximately 1,395.70 hectares within a prospective geological environment associated with copper-gold mineralization. Historical exploration has identified geological features and mineral occurrences consistent with a copper-gold-silver exploration target. The property provides an opportunity for investors seeking exposure to a strategically positioned exploration asset with historical technical work and significant exploration upside.",
      },
      {
        heading: "Acquisition Opportunity",
        type: "bullet_list",
        content: [
          "Purchase Price: $120,000.00 CAD",
          "Net Smelter Return (NSR): 2% NSR Royalty retained on future mineral production",
          "NSR Buyback Provision: purchaser has the option to buy back 1% of the 2% NSR for $1,000,000.00 CAD",
          "Upon exercise of the buyback option, the remaining royalty interest would be 1% NSR retained",
        ],
      },
      {
        heading: "Investment Highlights",
        type: "bullet_list",
        content: [
          "1,395.70-hectare mineral claim package",
          "British Columbia mining jurisdiction",
          "Copper-gold-silver exploration opportunity",
          "Historical exploration database",
          "Existing geological information and targets",
          "Low acquisition entry cost",
          "Attractive royalty structure",
          "Exploration upside with future discovery potential",
        ],
      },
      {
        heading: "Mineral Occurrence",
        type: "paragraph",
        content:
          "The property is associated with the Babs mineral occurrence (MINFILE 093L 342), which is classified as a porphyry copper ± molybdenum ± gold exploration environment. The documented commodities include gold and copper.",
      },
      {
        heading: "Historical High-Grade Sample Highlights",
        type: "bullet_list",
        content: [
          "Sample 45224: 5.0 g/t Au (ICP-ES)",
          "Sample 042456: 2.0 g/t Au (ICP-ES)",
          "These results were obtained from mineralized intrusive rock samples containing approximately 1–2% pyrite with traces of chalcopyrite (2012 grab samples).",
        ],
      },
      {
        heading: "Geological Programs",
        type: "bullet_list",
        content: [
          "Geological mapping",
          "Prospecting",
          "Rock sampling",
          "Geological interpretation",
          "Mineral occurrence evaluation",
        ],
      },
      {
        heading: "Geochemical Surveys",
        type: "bullet_list",
        content: [
          "Soil geochemical surveys",
          "Rock geochemistry",
          "Follow-up sampling",
          "These programs identified discrete geochemical anomalies requiring additional evaluation.",
        ],
      },
      {
        heading: "Geophysical Exploration",
        type: "bullet_list",
        content: [
          "Magnetic anomalies",
          "Intrusive bodies",
          "Potential sulphide-bearing zones",
          "These datasets provide a foundation for modern exploration targeting.",
        ],
      },
      {
        heading: "Prospecting & Sampling",
        type: "paragraph",
        content:
          "In 2012, prospecting crews completed field investigations on the Babs claims, collecting samples from available bedrock exposures. Several samples were identified as altered intrusive rocks containing pyrite and chalcopyrite.",
      },
      {
        heading: "Geological Opportunity",
        type: "bullet_list",
        content: [
          "Intrusive rock units",
          "Hydrothermal alteration zones",
          "Copper sulphide occurrences",
          "Historical geochemical anomalies",
          "Exploration targets requiring additional evaluation",
        ],
      },
      {
        heading: "Exploration Potential",
        type: "bullet_list",
        content: [
          "Compilation of historical exploration data",
          "Updated geological interpretation",
          "Detailed geophysical surveys",
          "Soil and rock geochemistry",
          "Drill target development",
          "Diamond drilling programs",
        ],
      },
      {
        heading: "Investor Considerations",
        type: "bullet_list",
        content: [
          "A defined land position",
          "Existing technical history",
          "A clear acquisition structure",
          "Retained royalty participation",
          "Potential for value creation through exploration success",
        ],
      },
      {
        heading: "Regional Geology & Setting",
        type: "paragraph",
        content:
          "The Babs Mineral Claim is located within a highly prospective porphyry copper district of central British Columbia and is situated approximately 9 km from the former Granisle Mine and 17 km from the Bell Mine. The claim area lies within the broader Babine Lake mining camp, where several significant copper-gold porphyry systems occur. The regional geology is characterized by Jurassic Hazelton Group volcanic rocks intruded by Eocene Babine Plutonic Suite porphyries, which are associated with copper, gold, silver, and molybdenum mineralization. The close proximity of the Babs Mineral Claim to these past-producing deposits suggests that it occupies a favourable geological setting influenced by the same intrusive, structural, and hydrothermal processes responsible for mineralization at the Granisle and Bell deposits.",
      },
      {
        heading: "Granisle Mine (Nearby Past Producer)",
        type: "paragraph",
        content:
          "The Granisle Mine, located approximately 9 km from the Babs Mineral Claim on MacDonald Island in Babine Lake, is a past-producing porphyry copper-gold-silver-molybdenum deposit. The deposit is hosted by Jurassic Hazelton Group volcanic rocks intruded by Eocene Babine Plutonic Suite quartz diorite and biotite-feldspar porphyry bodies. Mineralization occurs as stockwork-style veining and disseminations, with chalcopyrite, bornite, pyrite, and molybdenite as the principal ore minerals. The deposit is associated with potassic, sericitic, and propylitic alteration zones, and mineralization is structurally controlled by northwest-trending faults and fractures. Mining operations from 1966 to 1982 produced significant quantities of copper, gold, silver, and molybdenum, confirming the economic potential of the Babine Lake porphyry district.",
      },
      {
        heading: "Bell Mine (Nearby Past Producer)",
        type: "paragraph",
        content:
          "The Bell Mine, located approximately 17 km from the Babs Mineral Claim on Newman Peninsula at the north end of Babine Lake, is another major past-producing porphyry copper deposit. The Bell deposit is hosted primarily by Eocene Babine Plutonic Suite biotite-feldspar porphyry intrusions that cut Jurassic Hazelton Group volcanic rocks and Cretaceous Skeena Group sedimentary rocks. Copper mineralization occurs mainly as disseminated and fracture-controlled chalcopyrite with lesser bornite, associated with quartz stockwork veining and hydrothermal alteration. The deposit also contains gold, silver, zinc, lead, and molybdenum values. Production began in 1972, and the Bell Mine processed approximately 71 million tonnes of ore, making it one of the significant copper producers within the Babine Lake porphyry camp.",
      },
      {
        heading: "Property Location Map",
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/Babs_Map.jpg",
        imageCaption:
          "Babs Property claim outline with MINFILE 093L 342 occurrence.",
      },
      {
        heading: "Regional Context Map",
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/Babs_Regional_Map.jpg",
        imageCaption:
          "Babs Property relative to the Bell and Granisle mines, Babine Lake.",
      },
    ],
  },
  {
    id: "sub-007",
    title: "The Polley Property - British Columbia",
    type: "project",
    parentProjectId: "bc-005",
    isForSale: true,
    region: "British Columbia, Canada",
    image:
      "https://i.cbc.ca/ais/1.4237116,1756424464000/full/max/0/default.jpg?im=Crop%2Crect%3D%280%2C172%2C3400%2C1912%29%3B",
    coordinates: [52.531841, -121.582004],
    summary:
      "1,100.66-hectare alkalic porphyry copper-gold exploration property located in the same district as the producing Mount Polley Mine.",
    quickFacts: [
      { label: "Property", value: "The Polley Property" },
      { label: "Area", value: "1,100.66 hectares" },
      { label: "Location", value: "British Columbia, Canada" },
      {
        label: "Claims",
        value: "Three mineral claims — Tenures 1101390, 1112234, 1121170",
      },
      {
        label: "Deposit Model",
        value: "Alkalic Porphyry Copper-Gold (Deposit Type L03)",
      },
      { label: "Purchase Price", value: "CAD $75,000.00 Cash" },
      {
        label: "Royalty",
        value: "2% NSR (buyback of 1% for CAD $1,000,000.00, leaving 1% NSR)",
      },
      { label: "Commodities", value: "Cu, Au, Ag" },
    ],
    tags: ["Copper", "Gold", "Silver", "Porphyry"],
    sections: [
      {
        heading: "Investment Highlights",
        type: "bullet_list",
        content: [
          "Large Strategic Land Position — 1,100.66 hectares of mineral claims located within a proven copper-gold district of British Columbia.",
          "Alkalic Porphyry Copper-Gold Target — the Property is interpreted as prospective for an alkalic porphyry Cu-Au system, a globally important deposit environment associated with large-scale copper and gold discoveries.",
          "Immediate District-Scale Advantage — located in the same broader mineral district as the producing Mount Polley Mine, providing strategic geological context and proximity to established mining infrastructure.",
        ],
      },
      {
        heading: "Executive Summary",
        type: "paragraph",
        content:
          "Prospectors Micheal Langille and Richard Young present The Polley Property, a high-potential copper-gold exploration opportunity positioned in one of British Columbia's recognized mineral belts. The Property consists of three mineral claims totaling 1,100.66 hectares and represents a strategic acquisition opportunity for a private mining company seeking exposure to copper-gold exploration upside in a mature mining jurisdiction. The geological setting is favourable for discovery, with the Property interpreted to share characteristics associated with alkalic porphyry copper-gold systems, including favourable intrusive environments, structural controls, magnetic responses, and geochemical signatures. The Property's proximity to the operating Mount Polley Mine provides a significant strategic advantage. Mount Polley is a producing copper-gold-silver operation and demonstrates the established mineral potential of the surrounding district.",
      },
      {
        heading: "Mt Polley _ Rick Young property",
        type: "SimpleImage",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1784905972/Mt_Polley___Rick_Young_property_page-0001_veqv0i.jpg",
        imageCaption: "Mt Polley _ Rick Young property Claim Area Overview",
      },
      {
        heading: "Why Buy The Polley Property Now",
        type: "bullet_list",
        content: [
          "Copper-Gold Fundamentals — copper demand continues to be driven by electrification, infrastructure investment, and energy transition requirements. Quality copper-gold exploration assets in established jurisdictions are increasingly strategic acquisition targets. Offers exposure to copper discovery potential, gold exploration upside, BC mining infrastructure, and an established geological district.",
          "Located Within a Proven Mining District — the Property is located in a region hosting significant copper-gold mineralization. The nearby Mount Polley Mine has historically produced copper, gold, and silver. An operating mine nearby provides geological validation of the district, existing regional exploration knowledge, nearby infrastructure, and potential future synergies.",
          "Compelling Geological Model — targets an alkalic porphyry Cu-Au system, characterized by monzonitic intrusive rocks, monzodiorite, syenitic intrusions, and island arc geological settings. Expected mineral assemblages include chalcopyrite, bornite, magnetite, pyrite, and gold-bearing mineralization.",
          "Untapped Exploration Upside — similar intrusive and volcanic geology to nearby deposits, comparable structural environment, magnetic anomalies, and geochemical indications. Much of the Property may have limited surface exposure due to glacial-derived cover, meaning modern exploration techniques may identify targets not previously exposed at surface.",
        ],
      },
      {
        heading: "Access & Infrastructure Advantage",
        type: "bullet_list",
        content: [
          "Established access via the Likely Road corridor northeast of Williams Lake.",
          "Year-round access",
          "Nearby mining activity",
          "Regional workforce",
          "Existing exploration history",
        ],
      },
      {
        heading: "Alteration System",
        type: "bullet_list",
        content: [
          "The Property is considered prospective based on alteration styles and geological features commonly associated with porphyry systems.",
          "Potassic Alteration — associated minerals include biotite and potassium feldspar.",
          "Calc-Silicate Alteration — these alteration zones can represent areas of strong hydrothermal activity and are often associated with copper-gold mineralization.",
        ],
      },
      {
        heading: "Structural and Exploration Indicators",
        type: "bullet_list",
        content: [
          "Similar intrusive and volcanic rocks to nearby deposits",
          "Regional structural similarities",
          "Magnetic responses",
          "Geochemical anomalies",
          "Potential for concealed mineralization due to glacial-derived sediment cover masking bedrock exposure, creating exploration upside where modern geophysical and geochemical techniques may identify buried mineralized systems.",
        ],
      },
      {
        heading: "Strategic Acquisition Rationale",
        type: "bullet_list",
        content: [
          "A large exploration land package",
          "A copper-gold target in British Columbia",
          "A property near an operating mine district",
          "A proven geological environment",
          "A low entry acquisition cost",
          "Significant exploration leverage",
          "The Property is classified as an alkalic porphyry Cu-Au exploration target (Deposit Type L03), a deposit style commonly associated with intrusive complexes formed in island arc geological environments and important globally as a source of copper and gold.",
        ],
      },
      {
        heading: "Property Location Map",
        type: "SimpleImage",
        image: "/images/projects/British-Columbia/Polley Property.jpg",
        imageCaption:
          "Polley North and Polley East claim blocks, located between Hydraulic and Likely, BC, near Polley Lake and the Mount Polley Mine.",
      },
    ],
  },
  {
    id: "ak-002",
    title: "Tripple Creek Gold Mine - Nome, Alaska",
    type: "project",
    isForSale: true,
    region: "Alaska, USA",
    image:
      "https://fayranches.com/wp-content/uploads/2025/09/alaska-gold-mine-for-sale-tripple-creek-gold-mine.jpg",
    coordinates: [64.52133, -165.2613], // approximate — Nome, AK area; refine with exact claim location if available
    summary:
      "Turnkey patented placer gold mine six miles from Nome, Alaska, with active gold and aggregate production and post-mining subdivision upside.",
    quickFacts: [
      { label: "Property", value: "Tripple Creek Gold Mine" },
      { label: "Location", value: "Nome, Alaska, USA" },
      { label: "Area", value: "750± acres" },
      { label: "Asking Price", value: "USD $11,000,000" },
      {
        label: "Claim Type",
        value: "Patented claims (3 recorded, incl. one for antimony)",
      },
      {
        label: "Commodities",
        value: "Au (placer gold), sand & gravel aggregate",
      },
    ],
    tags: ["Gold", "Placer", "Aggregate", "Alaska"],
    sections: [
      {
        heading: "Property Overview",
        type: "paragraph",
        image:
          "https://fayranches.com/wp-content/uploads/2025/09/alaska-land-for-sale-tripple-creek-gold-mine.jpg",
        content:
          "Tripple Creek Gold Mine offers a compelling multi-revenue investment just six miles from Nome, Alaska. The 750± acre patented operation produces coarse, high-purity gold alongside premium sand and gravel aggregate in strong local demand, while post-mining land subdivision has historically sold at $17,500 to $50,000 per acre. With highway access, city power, air freight connections to Anchorage, and equipment resources readily available in Nome, this turnkey mine is primed for continued production and long-term returns.",
      },
      {
        heading: "Property Facts",
        type: "bullet_list",
        content: [
          "750± acres of patented claims located within 6 miles of the city of Nome",
          "Great access from Nome via Nome-Council Road and Nome-Taylor Highway (Beam Road); both are maintained highways",
          "The placer gold deposit is composed of 20 to 25 feet of weakly gold-bearing glacial outwash overburden, burying 20 feet of gold-bearing alluvial gravel and marine sands that make up the pay section",
          "The gold is coarse, 91.5% pure, and easy to recover due to minimal clay and sparse black sands",
          "Ground conditions are excellent due to easily drained sediment overlying carbonate (marble) bedrock with solution cavities (karst); permafrost is absent to discontinuous",
          "The sand and gravel aggregate by-product is salable and may be the highest quality aggregate in the Nome area for concrete, bedding, and road/pad construction",
          "Lands with low mineral potential or post-mining can be subdivided for lot sales, currently selling for $17,500 to $50,000 per acre; on-site gravel is available for building roads and pads",
          "City power is available from the main intertie along Beam Road",
          "Anchorage is a 1 hour-20± minute flight from Nome, two flights per day; several air freight companies have regularly scheduled flights from Anchorage to Nome",
          "Three commercial barging companies and several contracting companies offer barge services from Seattle or Anchorage to Nome for heavy equipment and freight",
          "Heavy equipment rentals available from two local contracting companies",
        ],
      },
      {
        heading: "Gold & Production Details",
        type: "paragraph",
        content:
          "The creek originates near Newton Peak and flows across the Nome coastal plain and Nome River floodplain, areas historically mined for gold. Mining in the modern era commenced in ~1997 and has been more or less continuous to the present, with the current operator mining gold and aggregate here since 2015. The gold is coarse and lustrous, with little staining and mostly rounded discoidal shapes; the largest nugget recovered by the current operation is 1.1 ounces. Placer mine tailings extend over 3,000 feet along the creek at elevations between 50 and 150 feet.",
      },
      {
        heading: "Site & Equipment Photos",
        type: "ImageGallery",
        images: [
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/gold-production-alaska-tripple-creek-gold-mine.jpg",
            alt: "Gold production",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/panned-gold-alaska-tripple-creek-gold-mine.jpg",
            alt: "Panned gold",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/large-excavator-alaska-tripple-creek-gold-mine.jpg",
            alt: "Large excavator",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/paydirt-alaska-tripple-creek-gold-mine.jpg",
            alt: "Paydirt",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/mine-site-alaska-tripple-creek-gold-mine.jpg",
            alt: "Mine site",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/secondary-loader-alaska-tripple-creek-gold-mine.jpg",
            alt: "Secondary loader",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/overburden-alaska-tripple-creek-gold-mine.jpg",
            alt: "Overburden",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/pump-alaska-tripple-creek-gold-mine.jpg",
            alt: "Pump",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/sluicing-alaska-tripple-creek-gold-mine.jpg",
            alt: "Sluicing",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/summary-alaska-tripple-creek-gold-mine.jpg",
            alt: "Summary",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/connex-alaska-tripple-creek-gold-mine.jpg",
            alt: "Connex storage",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/excavator-dozer-alaska-tripple-creek-gold-mine.jpg",
            alt: "Excavator and dozer",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/containers-alaska-tripple-creek-gold-mine.jpg",
            alt: "Containers",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/gold-loader-alaska-tripple-creek-gold-mine.jpg",
            alt: "Gold loader",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/conveyor-alaska-tripple-creek-gold-mne.jpg",
            alt: "Conveyor",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/dozer-alaska-tripple-creek-gold-mine.jpg",
            alt: "Dozer",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/cover-alaska-tripple-creek-gold-mine.jpg",
            alt: "Cover image",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/excavator-alaska-tripple-creek-gold-mine.jpg",
            alt: "Excavator",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/muskoxen-alaska-tripple-creek-gold-mine.jpg",
            alt: "Muskoxen near the property",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/lake-in-nome-alaska-tripple-creek-gold-mine.jpg",
            alt: "Lake in Nome",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/crane-alaska-tripple-creek-gold-mine.jpg",
            alt: "Crane",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/aerial-alaska-tripple-creek-gold-mine.jpg",
            alt: "Aerial view",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/gold-investment-alaska-tripple-creek-gold-mine.jpg",
            alt: "Gold investment",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/mine-camp-alaska-tripple-creek-gold-mine.jpg",
            alt: "Mine camp",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/forklift-alaska-tripple-creek-gold-mine.jpg",
            alt: "Forklift",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2025/09/gold-mine-tripple-creek-gold-mine.jpg",
            alt: "Gold mine",
          },
        ],
      },
    ],
  },
  {
    // TODO: Verify placeholder ID sequence against codebase
    id: "sub-008",
    type: "subproject",
    title: "Ferroux Property - British Columbia",
    summary:
      "Gold-silver-copper-zinc vein, breccia and stockwork showing on claim #1136051, located on a high-elevation ridge near the Arlington South target between Saunier Creek and the West Kettle River valley, BC.",
    region: "British Columbia, Canada",
    // TODO: Replace with an actual property photo — reusing parent BC header image as a placeholder
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/b7/City_of_Kamloops.jpg",
    coordinates: [49.55861, -119.15392],
    parentProjectId: "bc-005",
    isForSale: true,
    quickFacts: [
      { label: "Property", value: "Ferroux" },
      { label: "Claim Number", value: "1136051 (41.91 ha)" },
      { label: "Mining Division", value: "Greenwood" },
      { label: "MINFILE Number", value: "082ENW092 / 082ENW119" },
      { label: "Status", value: "Showing" },
      { label: "Commodities", value: "Au, Ag, Cu, Zn" },
      {
        label: "Deposit Type",
        value: "Intrusive-Related Vein, Breccia & Stockwork",
      },
      { label: "Owner", value: "Christopher Adamson (100%)" },
    ],
    tags: ["Gold", "Silver", "Copper", "Zinc", "Intrusive-Related"],
    sections: [
      {
        heading: "Property Overview",
        type: "paragraph",
        content:
          "The Ferroux showing is located on a high-elevation ridge sitting between Saunier Creek and the West Kettle River valley, on the west side of Ferroux Creek, approximately 9.5 kilometres north-northwest of Carmi within the Greenwood Mining Division of British Columbia. Claim #1136051 covers 41.91 hectares and hosts a documented gold-silver-copper-zinc vein, breccia, and stockwork occurrence associated with a major north-south fault in the Ferroux Creek valley.",
      },
      {
        type: "SimpleImage",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1784912048/Ferroux1_cu6njd.jpg",
      },
      {
        type: "SimpleImage",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1784912048/Ferroux2_r71efq.jpg",
      },
      {
        heading: "Claim Details & Geologic Context",
        type: "bullet_list",
        content: [
          "Name: FERROUX, WT",
          "Mining Division: Greenwood",
          "BCGS Map: 082E055 | NTS Map: 082E11E",
          "Status: Showing",
          "Latitude: 49.55861° N | Longitude: -119.15392° W",
          "UTM: Zone 11 (NAD 83), Northing 5492571, Easting 344860",
          "Commodities: Gold, Silver, Copper, Zinc",
          "Deposit Type: Intrusive-related vein, breccia and stockwork system",
          "Tectonic Belt: Omineca | Terrane: Plutonic Rocks, Overlap Assemblage",
          "Terrain: Moving up steeper ridge slopes, heavily forested with historical logging cutblocks scattered across the zone",
          "Adjacent Target: Arlington South Target (MINFILE 082ENW119) located right over the crest of the north-south trending ridge to the east",
        ],
        links: [
          {
            textPreview: "MINFILE 082ENW092 — Ferroux Showing",
            description:
              'Gold, Silver, Copper occurrence within claim #1136051 — the "Ferroux" prospect (BC MINFILE summary).',
            url: "https://minfile.gov.bc.ca/Summary.aspx?minfilno=082ENW092",
          },
          {
            textPreview: "MINFILE 082ENW119 — Arlington South",
            description:
              "MINFILE record for the nearby Arlington South target on the ridge crest.",
            url: "https://minfile.gov.bc.ca/Summary.aspx?minfilno=082ENW119",
          },
          {
            textPreview: "Claim #1136051 — Tenure Details",
            description:
              "View mineral tenure details on Mineral Titles Online BC",
            url: "https://www.mtonline.gov.bc.ca/mtov/tenureDetailExecute.action?tenureNumberIDParam=1136051",
          },
          {
            textPreview: "Claim #1136051 — Claim Map",
            description: "View the tenure map on Mineral Titles Online BC",
            url: "https://www.mtonline.gov.bc.ca/mtov/showTenureExecute.action?tenureNumberIDParam=1136051",
          },
        ],
      },
      {
        heading: "Capsule Geology & Structure",
        type: "paragraph",
        content:
          "The property sits directly on the geologic contact line where Jurassic quartz diorite meets Carboniferous-Permian Anarchist Group chlorite-hornblende schists—a contact zone known for causing shearing that forms quartz-calcite veins containing gold, silver, and copper (chalcopyrite). The showing occurs in quartz monzonite of the Eocene Coryell Intrusions, underlain by granodiorite of the Cretaceous-Tertiary Okanagan Batholith and overlain to the north by dacite of the Eocene Penticton Group, Marron Formation.\n\nMineralization is heavily concentrated along the north-south Ferroux Creek fault zone where it intersects smaller east-west cross-faults. Within and adjacent to these structural intersections, the host quartz monzonite is intensely brecciated, silicified, and features a prominent rusty weathering zone (gossan) containing up to 10% disseminated pyrite and minor pyrrhotite. Anomalous gold, silver, copper, and zinc assays are associated with these structural boundaries.",
      },
      {
        heading: "Exploration History",
        type: "bullet_list",
        content: [
          "Discovered in 1988 by Minnova Inc. through heavy mineral sampling techniques.",
          "Prospecting, geochemical and geological mapping programs followed by trenching in 1989 — 355 metres excavated across 9 trenches.",
          "Chip samples from the trenches were analysed for gold, silver, copper, lead and zinc.",
          "Exploration uncovered anomalous precious metal assays via trenching across the fault boundary.",
          "Best precious metal values, from trench 89-B, were 0.72 g/t gold and 0.7 g/t silver, with lesser copper and zinc (Assessment Report 20070).",
        ],
      },
      {
        heading: "Tenure Status",
        type: "bullet_list",
        content: [
          "Title/Application Number: 1136051 — Mineral (M), Claim (C)",
          "Area: 41.91 hectares",
          "Mining Division: Greenwood | Map Number: 082E",
          "Issue Date: 2026/JUL/16 | Good To Date: 2027/JUL/16",
          "Owner: Christopher Adamson — 100%",
        ],
      },
      {
        type: "SimpleImage",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786014794/Ferroux_wolj5e.png",
      },
      {
        heading: "Ferroux Property – Exploration Video",
        type: "paragraph",
        content:
          "Field exploration and terrain overview footage for the Ferroux showing (Claim #1136051).",
        VideoLinks: [
          {
            title: "Ferroux Property – Field & Terrain Video",
            description:
              "Field exploration overview and geological terrain footage.",
            googleDriveUrl:
              "https://drive.google.com/file/d/1X1w02NabYnJgkVp3wNn6DYD3H2YQk6Ed/view",
          },
        ],
      },
      // pdf file
      {
        type: "PdfDocuments",
        heading: "Project Documentation",
        documents: [
          {
            fileUrl: "https://apps.nrs.gov.bc.ca/pub/aris/Report/20070.pdf/",
            fileName: "20070.pdf",
          },
          {
            fileUrl:
              "/images/projects/British-Columbia/Ferroux_Property_Opinion_Summary.pdf",
            fileName: "Ferroux_Property_Opinion_Summary.pdf",
          },
        ],
      },
    ],
  },
  {
    id: "ma-001",
    type: "project",
    title: "Prepared Devonian Trilobites - Alnif, Morocco",
    summary:
      "Collection of authentic, commercially prepared Devonian trilobite fossils (featuring spiny Dicranurus/odontopleurid and phacopid specimens) from the Anti-Atlas region around Alnif, Morocco.",
    region: "Drâa-Tafilalet, Morocco",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786013588/bfa9f68f-e495-471e-9d41-51c8f24126fe_knvtk9.jpg",
    coordinates: [31.1141, -5.1715],
    isForSale: true,
    quickFacts: [
      { label: "Product", value: "Prepared Trilobite Fossils" },
      {
        label: "Locality",
        value: "Alnif / Ma'der Basin, Anti-Atlas Mountains",
      },
      { label: "Country", value: "Morocco" },
      { label: "Geologic Era", value: "Devonian (~390 Million Years Old)" },
      {
        label: "Primary Taxa",
        value: "Odontopleurida / Phacopida (Phacops, Reedops, Dicranurus)",
      },
      { label: "Matrix Type", value: "Gray / Light-Colored Limestone" },
      {
        label: "Preparation Style",
        value: "Air-Abrasive Lab Prepared (Free-Standing Spines)",
      },
    ],
    tags: ["Fossils", "Trilobites", "Devonian", "Morocco", "For Sale"],
    sections: [
      {
        heading: "Overview & Specimen Authenticity",
        type: "paragraph",
        content:
          "This listing features genuine, lab-prepared Devonian trilobite fossils sourced from the world-famous deposits of the Atlas Mountains near Alnif, Morocco. The collection includes both elaborate, multi-spined specimens (such as Dicranurus, Ceratarges, or Comura) with free-standing thoracic spines freed via meticulous air-abrasive work, as well as classic phacopid specimens (Phacops / Reedops) displaying jet-black mineralized exoskeletons set on natural gray limestone matrix.",
      },
      {
        heading: "Specimen Image Gallery",
        type: "ImageGallery",
        images: [
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786013588/bfa9f68f-e495-471e-9d41-51c8f24126fe_knvtk9.jpg",
            alt: "Spiny Moroccan Devonian Trilobite on Matrix",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786013594/18b8c64f-1b91-4046-b0c0-231c90d88973_vnkvhv.jpg",
            alt: "Moroccan Trilobite Fossil Specimen",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786013593/d1d42dad-a077-4529-9aea-fde0d5c9508f_nykhfq.jpg",
            alt: "Prepared Trilobite Close-Up Detail",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786013592/966e5089-7c48-49a5-8b17-af12c495ab27_aa4gua.jpg",
            alt: "Phacopid Trilobite Specimen",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786013591/f8ed5888-4e7b-4a1b-95f1-a9475ecababb_ecwur5.jpg",
            alt: "Detailed Exoskeleton and Matrix View",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786013591/1cc5a37e-6354-423c-8a08-286c81248d2c_du4zsv.jpg",
            alt: "Trilobite Thorax and Spine Detail",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786013590/3d5704b5-fa5d-4b60-9f7e-d7598f74574f_mn6nkx.jpg",
            alt: "Preparation Detail on Limestone Base",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786013589/0be58dba-3b9e-4461-bc78-bb8e1b1a596e_al5vs5.jpg",
            alt: "Moroccan Fossil Specimen Overview",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786013589/893b6135-2195-48a0-955c-6fc029fc3544_krvv8h.jpg",
            alt: "Trilobite Cephalon and Segmentation",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786013589/1c30d806-405c-44d3-bfd0-33a4a8e5f9b0_oxqvov.jpg",
            alt: "Fossil Matrix Side View",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1786013588/6e4579a0-2d4f-479f-b032-2ef7ec773fbf_ycfjeb.jpg",
            alt: "Complete Trilobite Specimen",
          },
        ],
      },
      {
        heading: "Key Physical & Morphological Features",
        type: "bullet_list",
        content: [
          "Exoskeleton: Jet-black, mineralized calcite exoskeleton characteristic of Devonian fossil beds in the Anti-Atlas region.",
          "Morphology (Spiny Type): Distinct cephalon with raised eye structures/tubercles, thoracic segments with free-standing curved lateral/pleural spines.",
          "Morphology (Phacopid Type): Inflated cephalon, clear thoracic segmentation, compact body structure, and short lateral genal spines.",
          "Matrix: Natural light-gray to brownish Devonian limestone host rock.",
          "Luster / Gloss: Natural mineral sheen with light post-preparation protective coating (standard practice for preventing spine degradation).",
        ],
      },
      {
        heading: "Preparation & Authenticity Indicators",
        type: "bullet_list",
        content: [
          "Skilled lab preparation using air-abrasive tools under microscope magnification to isolate delicate spines from the host matrix.",
          "Spines display natural variation in curvature and thickness rather than synthetic uniformity.",
          "Consistent matrix composition without artificial glue boundaries or synthetic resin fill lines.",
          "Hard mineralized shell texture consistent with authentic fossilized calcite.",
        ],
      },
    ],
  },
  {
    // TODO: verify ID sequence for Nevada
    id: "nv-001",
    type: "project",
    title: "Cleveland-Delano Project - Nevada",
    summary:
      "A consolidated, district-scale Carbonate Replacement Deposit (CRD) asset unifying approximately 1,000 acres across four historic mining centers. Features historical high-grade production of silver, lead, and zinc with a conceptual target of 5 million tons @ ~50 oz/ton AgEq.",
    region: "Elko County, Nevada, USA",
    // TODO: Add actual hero image URL (e.g. site geology map or historical mine photo)
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1787499930/Lamoille-1-1024x739_vorz9c.jpg",
    // TODO: Confirm if you prefer the exact Combined Delano-Cleveland coordinate or the Cleveland Mine specifically
    coordinates: [41.67167, -114.27333],
    isForSale: true,
    author: "Chris Adamson",
    quickFacts: [
      {
        label: "Property",
        value: "Cleveland-Delano Resources",
      },
      {
        label: "District",
        value: "Delano Mountains Mining District",
      },
      {
        label: "Area",
        value: "~1,000 acres",
      },
      {
        label: "Commodities",
        value: "Ag, Pb, Zn (Secondary Cu, Au)",
      },
      {
        label: "Deposit Type",
        value: "CRD / Polymetallic Replacement",
      },
      {
        label: "Status",
        value: "Exploration Stage",
      },
    ],
    tags: [
      "Silver",
      "Lead",
      "Zinc",
      "CRD",
      "Polymetallic",
      "Nevada",
      "For Sale",
    ],
    sections: [
      {
        heading: "Executive Summary",
        type: "paragraph",
        content:
          "The Cleveland-Delano Project is a consolidated, district-scale Carbonate Replacement Deposit (CRD) asset situated in Elko County, Nevada. The project unifies approximately 1,000 acres encompassing four historic mining centers (including the Cleveland, Delano, Gold Note, and 86 Mines) into a single contiguous block. Cleveland-Delano offers resource investors an entry point into a large-scale silver-lead-zinc replacement system in a top-tier North American mining jurisdiction.",
      },
      {
        heading: "Geology & Structural Setting",
        type: "bullet_list",
        content: [
          "Host Rocks: Favorable Paleozoic carbonate stratigraphy (Permian Pequop and Grandeur Formations) dominated by reactive limestones and dolomites.",
          "Structural Architecture: Low-angle thrust faults, bedding-plane shears, and high-angle feeder structures provide primary fluid conduits, creating broad replacement horizons rather than narrow, isolated veins.",
          "Alteration & Textures: Classic CRD system indicators, including pervasive jasperoid development, decalcification, silica-carbonate replacement textures, and surface gossan/oxide expressions over massive sulfide zones.",
        ],
      },
      {
        heading: "Historical Grades, Production & Resource Indicators",
        type: "bullet_list",
        content: [
          "Historical Production (1872-1966): Recorded District Output of ~1.5 million oz Ag, 22 million lbs Pb, 1.3 million lbs Zn, and 333 oz Au across regular shipments to Salt Lake Valley smelters.",
          "Direct Shipping Ore (DSO) Grades: Historical direct-shipping ore averaged 50% Pb and 60 oz/ton Ag.",
          "Run-of-Mine / Stope Grades: Average mined replacement shoots yielded 20% to 25% Pb and 30 to 35 oz/ton Ag.",
          "Milling Feed: Historic on-site concentration averaged 15% Pb and 20 oz/ton Ag.",
          "Historical Resource Estimations: Historical evaluations outlined an unclassified historical block of approximately 240,000 short tons averaging 6.43 opt Ag, 5.6% Pb, and 3.8% Zn at the central mine areas.",
        ],
      },
      {
        heading: "Exploration Work & Drilling Status",
        type: "bullet_list",
        content: [
          "Modern Drilling Status (Untested Scale): The consolidated land position has seen limited to no modern systematic diamond drilling at depth or along strike.",
          "Exploration Void: Historical mining ceased primarily due to depth-of-haulage limitations, small-scale workings (inclines up to 1,750 feet), and water table handling rather than the depletion of the mineralizing system.",
          'Underground Sampling: Continuous channel and stope sampling across 6,200+ linear feet of historical underground workings confirmed broad replacement intervals along the "Upper Bed" limestone.',
          "Third-Party Data Verification: Independent validation from academic doctoral theses (Olsen, 1960), Nevada Bureau of Mines and Geology reports (1980), and Noranda Exploration internal technical memoranda (1980s) verify system continuity.",
          "Smelter Returns: Historic smelter receipts from the Delano and Stockdale shipments provide empirical verification of high metal recoveries and standard metallurgy.",
        ],
      },
      {
        heading: "Key Considerations for Mining Investors",
        type: "bullet_list",
        content: [
          "District-Scale Consolidation: Historic operations were severely fragmented by competing claim owners. Cleveland-Delano has unified four historic mines under one vehicle, enabling a systematic district-wide exploration program.",
          "Asymmetric Discovery Potential: With a conceptual target of 5 million tons at 50 oz/ton AgEq (~250 million oz AgEq), first-pass modern drilling into identified chimney and manto feeder zones provides direct discovery leverage.",
          "Established Infrastructure & Access: Situated in Elko County, Nevada, the project benefits from year-round road access, regional power routes, mining supply chains, and an established mining-friendly regulatory framework.",
          "Favorable Metallurgy: Historical gravity and flotation performance alongside smelter records demonstrate clean, high-recovery separation of lead, zinc, and silver concentrates without complex refractory constraints.",
          "Turnkey Technical Pathways: The project framework and geological model have been reviewed by a Certified Professional Geologist (CPG Qualified Person), establishing immediate readiness for standard NI 43-101 technical reporting and phased drill targeting.",
        ],
      },
      {
        heading: "Location & Access",
        type: "bullet_list",
        content: [
          "District: Delano (also known historically as Delno, Goose Creek, or Indian Springs area).",
          "Setting: Dry Creek Canyon on the west slope of Mine Mountain / northern Delano Mountains (Delano Range), near the Nevada–Utah border.",
          "Access: Roughly 30-36 miles north of Montello/Tecoma, in a remote area accessible mainly by 4x4 dirt roads.",
          "Nearby Infrastructure: Ghost town of Delano (post office closed 1927); the site is in the northeastern foothills of the range.",
        ],
      },
    ],
  },
  // Gemstones - Natural Ruby Mozambique
  {
    id: "mz-001", // TODO: verify ID sequence
    title: "Natural Ruby 2.01ct (Untreated) - Mozambique",
    summary:
      "Certified 2.01-carat untreated natural ruby from Mozambique. Exceptional vivid red color and transparency with zero heat or chemical treatment (100% natural). Includes full AIG Gemological Report certification and video inspection.",
    region: "Mozambique",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788960734/WhatsApp_Image_2026-09-08_at_11.13.14_PM_nfrqgw.jpg",
    coordinates: [-12.9732, 39.2944], // TODO: confirm exact coordinates (Montepuez ruby belt, Cabo Delgado, Mozambique)
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: [
      "Gemstones",
      "Ruby",
      "Corundum",
      "Untreated",
      "Certified",
      "Mozambique",
      "For Sale",
    ],
    quickFacts: [
      { label: "Variety", value: "Natural Ruby" },
      { label: "Weight", value: "2.01 Carats" },
      { label: "Measurements", value: "8 X 6 X 3 mm" },
      { label: "Color", value: "Vivid Red" },
      { label: "Transparency", value: "Transparent" },
      { label: "Origin", value: "Mozambique" },
      { label: "Treatment", value: "None (100% Natural / Untreated)" },
      { label: "Certification", value: "AIG Gemological Report Certified ☑️" },
      { label: "Price", value: "$1,350 USD Total" },
      { label: "Status", value: "Available For Sale" },
    ],
    sections: [
      {
        heading: "Executive Overview",
        type: "paragraph",
        content:
          "Offered for direct acquisition: a rare, investment-grade 2.01-carat natural ruby from the premier deposit in Mozambique. Exhibiting a highly coveted vivid red body color and clean transparency, this fine gemstone is 100% natural with zero thermal heating or chemical enhancements. Complete with an official AIG Gemological Report, high-resolution certificate imagery, and macro video verification.",
      },
      {
        heading: "Gemstone Specifications",
        type: "table",
        caption: "AIG Certified Physical and Optical Properties",
        headers: ["Parameter", "Specification"],
        rows: [
          ["Gemstone Variety", "Natural Ruby (Corundum)"],
          ["Carat Weight", "2.01 carats"],
          ["Dimensions", "8.0 X 6.0 X 3.0 mm"],
          ["Color Grade", "Vivid Red"],
          ["Transparency", "Transparent"],
          ["Cut / Shape", "Faceted Oval / Mixed Cut"],
          [
            "Treatment / Enhancement",
            "None (100% Natural, No Heat / No Chemical)",
          ],
          ["Geographic Origin", "Mozambique"],
          ["Certification", "AIG Gemological Report"],
          ["Total Asking Price", "$1,350 USD"],
        ],
      },
      {
        heading: "AIG Gemstone Report & Certificate",
        type: "SimpleImage",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1788960734/WhatsApp_Image_2026-09-08_at_11.13.14_PM_nfrqgw.jpg",
        imageCaption:
          "Official AIG Gemological Report certifying authenticity, 2.01 ct weight, and untreated status.",
      },
      {
        heading: "Video Inspection & Luster Showcase",
        type: "paragraph",
        content:
          "Watch the direct high-definition macro video of the 2.01ct Mozambique ruby under natural and direct light displaying brilliance, color saturation, and facet fire.",
        VideoLinks: [
          {
            title: "2.01ct Mozambique Natural Ruby — Video Inspection",
            description:
              "A close-up footage showcasing color depth, transparency, and sparkle.",
            url: "https://res.cloudinary.com/dfytfu2jq/video/upload/v1788960735/WhatsApp_Video_2026-09-08_at_11.13.48_PM_moumsb.mp4",
          },
        ],
      },
      {
        heading: "Key Highlights & Buyer Value",
        type: "bullet_list",
        content: [
          "100% Untreated Corundum: Less than 1% of gem-quality rubies recovered worldwide are unheated, making this untreated 2.01-carat specimen highly collectible.",
          "Classic Mozambique Provenance: Mozambique is renowned internationally as the leading source of top-tier rubies displaying intense red hue and high clarity.",
          "Full Third-Party Authentication: Backed by an independent AIG laboratory report confirming natural origin, physical dimensions, and lack of treatment.",
          "Attractive Wholesale Valuation: Competitively offered at $1,350 USD total (~$671/ct) representing substantial wholesale value for unheated certified rough/cut red ruby.",
        ],
      },
    ],
  },
  // Brazil - BHA Gold Project
  {
    id: "br-001", // TODO: verify ID sequence
    title: "BHA Gold Project - Bahia, Brazil",
    summary:
      "Advanced-stage shovel-ready orogenic gold and industrial quartz asset in Brazil's prolific Jacobina Mountain Gold Belt. Fully gazetted, homologated mining concession on 100% freehold land (300 ha) with 68 tonnes (~2.186M oz Au) homologated reserve certified by CBPM. Located 17 km along trend from Yamana Gold Complex (Pan American Silver).",
    region: "Bahia, Brazil",
    image:
      "https://www.mining-technology.com/wp-content/uploads/sites/19/2023/02/quarry-g31b59a8f8_1920.jpg",
    coordinates: [-11.1833, -40.5167], // TODO: confirm exact coordinates (Jacobina Mountain Gold Belt, Bahia, Brazil)
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: [
      "Gold",
      "Quartz",
      "Orogenic Gold",
      "Reserve",
      "Shovel Ready",
      "Open Pit",
      "Underground",
      "Brazil",
      "For Sale",
    ],
    quickFacts: [
      { label: "Asset Name", value: "BHA Gold Project" },
      {
        label: "Location",
        value:
          "Jacobina Mountain Gold Belt, Bahia, Brazil (~380 km from Salvador)",
      },
      {
        label: "Land Tenure",
        value:
          "300.00 ha fully gazetted homologated mining concession (SIGMINE registered, 100% freehold)",
      },
      {
        label: "Primary Commodities",
        value: "Gold (Au) with high-purity industrial quartz co-product",
      },
      {
        label: "Contained Gold",
        value:
          "68 tonnes (~2,186,000 oz Au) homologated reserve (CBPM certified)",
      },
      {
        label: "Resource Classes",
        value:
          "Measured: 263k oz | Indicated: 257k oz | Inferred: 838k oz | Proven: 2.186M oz",
      },
      {
        label: "Grades",
        value:
          "Regional Host: 2.0–3.0 g/t | Shoots: Up to 5.0 g/t | Pilot Head Grade: 9.44 g/t Au",
      },
      {
        label: "Strategic Adjacency",
        value: "17 km from Yamana Gold Complex (Pan American Silver) on strike",
      },
      {
        label: "Asking Price",
        value: "US$ 130M (~2.48% of gross in-situ gold value)",
      },
      { label: "Status", value: "Shovel-Ready / Fully Gazetted Concession" },
    ],
    sections: [
      {
        heading: "Resource & Reserve Inventory",
        type: "table",
        caption:
          "Homologated Gold Reserves and Resources certified by the State Geological Survey (CBPM) and gazetted in the Federal Official Gazette.",
        headers: [
          "Category",
          "Tonnes Gold (t Au)",
          "Contained Ounces (oz Au)",
          "Classification Authority",
        ],
        rows: [
          ["Measured Resource", "8.191 t", "263,345 oz", "CBPM Certified"],
          ["Indicated Resource", "8.000 t", "257,205 oz", "CBPM Certified"],
          ["Inferred Resource", "26.052 t", "837,585 oz", "CBPM Certified"],
          [
            "Proven / Homologated Reserve",
            "68.000 t",
            "2,186,000 oz",
            "Federal Official Gazette Gazetted",
          ],
        ],
      },
      {
        heading: "Project Specifications & Technical Parameters",
        type: "table",
        caption:
          "BHA Gold Project — Technical, Geological, and Operational Summary",
        headers: ["Parameter", "Project Specifications"],
        rows: [
          [
            "Location & Setting",
            "Jacobina Mountain Gold Belt, Bahia, Brazil; ~380 km from Salvador via BR-324/116/BA-131; 17 km from Yamana Gold Complex",
          ],
          [
            "Property Size & Rights",
            "300.00 continuous hectares in SIGMINE; 100% owned freehold rural property with zero third-party royalties or lease liabilities",
          ],
          [
            "Commodities",
            "Gold (Au) primary metal with high-purity industrial quartz as secondary co-product",
          ],
          [
            "Regional Host Grade",
            "2.0 to 3.0 g/t Au (regional host quartzite/conglomerate)",
          ],
          [
            "High-Grade Shoots",
            "Up to 5.0 g/t Au in structured quartz-mylonite vein shoots",
          ],
          [
            "Underground Channel Assays",
            "4.50 to 16.97 g/t Au raw mean (3.40 to 15.40 g/t Au capped at 50 ppm)",
          ],
          ["Bulk Pilot Head Grade", "9.44 g/t Au run-of-mine recovery"],
          [
            "Drilling Campaign",
            "CBPM diamond rotary core drilling to >300 m; >1,145 fire assays; 89%–100% recovery; 100% core library intact on-site",
          ],
          [
            "Exploration Completed",
            "Stratigraphic mapping (Rio do Ouro & Serra do Córrego formations), deep core drilling, underground galleries/shafts channel sampling, bulk pilot",
          ],
          [
            "Metallurgical Validation",
            "30-tonne (30,000 kg) ROM pilot sample yielded 283.2 g fine gold via gravity + cyanidation; simple non-refractory free-milling ore",
          ],
        ],
      },
      {
        heading: "Key Mining Considerations & Project Upside",
        type: "bullet_list",
        content: [
          "Turnkey Regulatory De-Risking: Full Mining Concession Decree officially gazetted and in full force, eliminating licensing bottlenecks. Up-to-date Annual Mining Reports (RAL) and fully approved Municipal Land Use permits.",
          "Significant M&A Arbitrage: Asking price of US$ 130M represents ~2.48% of gross in-situ value (US$ 5.24B base at US$ 2,400/oz Au), offering tremendous valuation re-rating potential.",
          "Dual-Method Mining Flexibility: Licensed for both open-pit extraction (shallow supergene/oxidized ore with a low 2.0:1 strip ratio) and selective underground mechanized stoping (Cut-and-Fill / Sublevel Stoping) in competent quartzite country rock.",
          "Modern Flowsheet with Zero Tailings Dams: Engineered for a modular 300 to 1,000 tpd Gravity + CIL/CIP plant achieving >92–94% gold recoveries. Incorporates filter presses and dry-stack tailings, completely bypassing geotechnical and regulatory dam liabilities.",
          "Exceptional Exploration Expansion: Current 68 t reserve is strictly delineated within the upper 300 m. Regional deposits on the Jacobina belt routinely continue past 1,000 m depth. A proposed 10,000 m Phase 1 drilling program (3,000 m infill, 5,000 m deep step-out, 2,000 m strike) is scoped to upgrade reserves to NI 43-101 / JORC standards.",
          "Turnkey Infrastructure & Fleet: Site includes debt-free earthmoving fleet (hydraulic excavators and dump trucks), established base camp buildings, access roads, perennial river water concessions, and nearby high-voltage grid power.",
        ],
      },
    ],
  },
  // Oregon - Elk Creek Gold Placer Claims
  {
    id: "or-001", // TODO: verify ID sequence
    title: "Elk Creek Gold Placer Claims - Baker County, Oregon",
    summary:
      "40 acres of active gold placer ground on Elk Creek in the historic Auburn mining district, Baker County, Oregon. Comprising two adjoining 20-acre BLM claims (Elk Creek 1 & Pig Head Placer) on a documented commercial gold producer with extensive historic dragline cuts, coarse nugget history, and good road access.",
    region: "Oregon, USA",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/c/c5/Elk_Creek_Dam.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    coordinates: [44.7125, -117.995], // TODO: confirm exact coordinates (Elk Creek, Auburn District, Baker County, OR)
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: [
      "Gold",
      "Placer Gold",
      "Nuggets",
      "Oregon",
      "Baker County",
      "Auburn District",
      "BLM Claims",
      "For Sale",
    ],
    quickFacts: [
      { label: "Property Name", value: "Elk Creek Gold Placer Claims" },
      {
        label: "Total Acreage",
        value: "40.00 Acres (Two adjoining 20-acre claims)",
      },
      { label: "Claim 1", value: "ELK CREEK 1 (OR106786339) — 20 Acres" },
      { label: "Claim 2", value: "PIG HEAD PLACER (OR106786338) — 20 Acres" },
      {
        label: "Mining District",
        value: "Historic Auburn District, Baker County, OR",
      },
      {
        label: "Commodity",
        value: "Placer Gold (Nuggets, Flakes & Fine Gold)",
      },
      {
        label: "Historic Grade",
        value: "~$0.50/yd³ at $35/oz Au (~0.44 g/yd³ from top to bottom)",
      },
      {
        label: "Historic Cleanup",
        value: "~16 oz nuggets & fine gold recovered in a single day (1938)",
      },
      {
        label: "Purchase Price",
        value: "$11,600 Total (Both Claims / 40 Acres)",
      },
      { label: "Status", value: "Active BLM Placer Claims For Sale" },
    ],
    sections: [
      {
        heading: "Executive Overview",
        type: "paragraph",
        content:
          "Available for acquisition: two adjoining active 20-acre federal placer claims totaling 40 acres along Elk Creek in the historic Auburn mining district west of Baker City, Baker County, Oregon. Elk Creek is a documented commercial gold placer producer with extensive historic dragline cuts, rich unworked gravels, and strong USGS/DOGAMI archival backing.",
      },
      {
        heading: "Documented Historic Commercial Production",
        type: "bullet_list",
        content: [
          "Documented Producer: Historic Norman Parker commercial dragline placer operation documented in contemporary 1937–1938 state mining records.",
          "Consistent Tested Grade: Parker tested gravel from top to bottom at approximately $0.50/yd³ at the historic $35/oz gold price — equivalent to approximately 0.44 grams of gold per cubic yard.",
          "Early Operating Yield: Approximately 20 ounces of placer gold recovered during an early operating period.",
          "High-Yield Single-Day Cleanup: A June 1938 report documented a single day's cleanup yielding approximately 16 ounces of coarse nuggets and fine gold.",
          "Mechanized Operation Scale: Operation employed two dragline shovels — one stripping overburden and the second feeding pay gravel into an on-site washing plant.",
          "Historic Placer Cut Dimensions: Open placer cut measured approximately 50 feet wide, 10–15 feet deep, and roughly 1/4 mile long.",
          "Pay Gravel Extent: Placer ground described in DOGAMI records as approximately 75 to 200 feet wide and ~15 feet deep.",
        ],
      },
      {
        heading: "Claim Details & Tenure Schedule",
        type: "table",
        caption: "Active Federal BLM Mining Claims — Baker County, Oregon",
        headers: [
          "Claim Name",
          "BLM Serial Number",
          "Acreage",
          "Drainage / District",
          "County / State",
        ],
        rows: [
          [
            "ELK CREEK 1",
            "OR106786339",
            "20 Acres",
            "Elk Creek / Auburn District",
            "Baker County, Oregon",
          ],
          [
            "PIG HEAD PLACER",
            "OR106786338",
            "20 Acres",
            "Elk Creek / Auburn District",
            "Baker County, Oregon",
          ],
        ],
      },
      {
        heading: "Geological Setting & District Dynamics",
        type: "paragraph",
        content:
          "The Auburn/Baker mining district is notable because historical geologists determined its prolific placer gold was derived from thousands of small gold-bearing quartz seams and veinlets distributed throughout the surrounding Elkhorn Ridge. This geological architecture distributed coarse nuggets, flakes, and fine gold across multiple tributary catchments in the Elk Creek system, creating extensive alluvial pay horizons rather than a single restricted channel.",
      },
      {
        heading: "Property Highlights & Exploration Potential",
        type: "bullet_list",
        content: [
          "40 contiguous acres across two active federal claims with verified BLM standing.",
          "Both coarse nuggets and fine placer gold historically documented and recovered.",
          "Extensive unmined virgin bench and elevated high-gravel exploration targets bordering the main cut.",
          "Multiple mapped USGS/MRDS gold occurrences and dedicated DOGAMI Elk Creek–Wilson Creek placer mapping.",
          "Direct, well-maintained road access suitable for conventional equipment transport.",
          "Offered with written One-Year Mineral Rights Guarantee provided directly by claim locator.",
        ],
      },
      {
        heading: "Acquisition Terms",
        type: "paragraph",
        content:
          "Asking price: $11,600 USD total for both active claims (40 acres combined). All transfer paperwork and BLM quitclaim deed documentation provided with sale. Serious inquiries welcome.",
      },
    ],
  },
  // Newfoundland - Sword & Gossan
  {
    id: "nl-001",
    title: "Sword & Gossan - Newfoundland",
    summary:
      "Early-stage Gold (Au), Copper (Cu), Nickel (Ni), Cobalt (Co), and PGE exploration property spanning 3,900.00 hectares (9,636.90 acres / 39.00 sq km) in Newfoundland and Labrador. Features exceptional surface grab sample assays from Gossan 115 and Sword Far North grading up to 1.33% Ni, 1.62% Cu, and 0.233% Co.",
    region: "Newfoundland, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1789822620/SwordAndGossan_coordinates_tgkbzx.jpg",
    coordinates: [54.348082, -63.850644],
    isForSale: false,
    author: "Stephen Stockley",
    contactEmail: "chris@miningpropertymaps.com",
    tags: [
      "Gold",
      "Copper",
      "Nickel",
      "Cobalt",
      "Platinum",
      "PGE",
      "Newfoundland",
      "For Sale",
    ],
    quickFacts: [
      { label: "Property Name", value: "Sword & Gossan" },
      {
        label: "Commodity",
        value: "Gold (Au), Copper (Cu), Nickel (Ni), Cobalt (Co), PGE",
      },
      { label: "Location", value: "Newfoundland, Canada" },
      { label: "NTS Map Sheets", value: "13L05, 13M01" },
      { label: "Stage", value: "Early" },
      { label: "Area (Hectares)", value: "3,900.00 ha" },
      { label: "Area (Acres)", value: "9,636.90 Acres" },
      { label: "Area (Sq Km)", value: "39.00 km²" },
      { label: "Seller / Agent", value: "Stephen Stockley" },
      { label: "Commission", value: "NO" },
      { label: "AG Commission", value: "NO" },
      { label: "Commission NSR", value: "NO" },
      {
        label: "Report",
        value: "Available on request (chris@miningpropertymaps.com)",
      },
    ],
    sections: [
      {
        heading: "Executive Summary",
        type: "paragraph",
        content:
          "The Sword & Gossan property represents a significant 3,900.00-hectare (9,636.90 acres / 39.00 sq km) early-stage mineral exploration opportunity situated in Newfoundland and Labrador. Targeted for polymetallic magmatic and structural mineralization, the project encompasses prospective horizons hosting Gold (Au), Copper (Cu), Nickel (Ni), Cobalt (Co), and Platinum Group Elements (PGE). High-grade surface grab and channel sampling programs across Gossan 115 and Sword Far North have confirmed multiple robust mineralized zones ready for systematic drill testing.",
      },
      {
        heading: "Property & Tenure Specifications",
        type: "table",
        caption: "Sword & Gossan — Land Package & Commercial Terms",
        headers: ["Parameter", "Details"],
        rows: [
          ["Project Name", "Sword & Gossan"],
          [
            "Primary Commodities",
            "Gold (Au), Copper (Cu), Nickel (Ni), Cobalt (Co), PGE",
          ],
          ["Location", "Newfoundland, Canada"],
          ["NTS Map Sheets", "13L05, 13M01"],
          ["Exploration Stage", "Early Stage"],
          ["Total Area (Hectares)", "3,900.00 ha"],
          ["Total Area (Acres)", "9,636.90 Acres"],
          ["Total Area (Sq Km)", "39.00 km²"],
          ["Seller / Selling Agent", "Stephen Stockley"],
          ["Buyer Commission", "NO"],
          ["AG Commission", "NO"],
          ["Commission NSR", "NO"],
          ["Status", "Available for Acquisition / Option"],
        ],
      },
      {
        heading: "Claim Block Breakdown & NTS Locations",
        type: "table",
        caption: "Sword & Gossan — Claim Block Area Breakdown by NTS Map Sheet",
        headers: ["NTS / Location", "Area (Hectares)", "Approx. Area (Acres)"],
        rows: [
          ["13L05", "275 ha", "679.5 Acres"],
          ["13L05", "75 ha", "185.3 Acres"],
          ["13L05", "25 ha", "61.8 Acres"],
          ["13L05", "50 ha", "123.6 Acres"],
          ["13L05", "325 ha", "803.1 Acres"],
          ["13L05", "125 ha", "308.9 Acres"],
          ["13L05", "550 ha", "1,359.1 Acres"],
          ["13M01", "150 ha", "370.7 Acres"],
          ["13M01", "2,050 ha", "5,065.7 Acres"],
          ["13M01", "275 ha", "679.5 Acres"],
          ["Total (13L05 & 13M01)", "3,900.00 ha", "9,636.90 Acres"],
        ],
      },
      {
        heading: "Exploration Highlights",
        type: "bullet_list",
        content: [
          "GOSSAN 115 Showing: Five (5) grab samples returned an impressive average of 1.14% Ni, 0.67% Cu, with one peak sample grading 1.62% Cu, and 0.194% Co.",
          "SWORD FAR NORTH Showing: High-grade Ni-Cu-Co-PGE analytical results returning up to 1.33% Ni, 1.62% Cu, and 0.233% Co across multiple independent assay points.",
          "Polymetallic Suite: Synergistic base and precious metal endowment combining high-tenor copper and nickel sulfides with cobalt, gold, and PGE credits.",
          "Expansive Scale: 39.00 sq km consolidated land package offering extensive untested strike potential along prospective geologic contacts.",
          "Clean Commercial Terms: Zero buyer commission, zero AG commission, and zero NSR royalty encumbrances.",
        ],
      },
      {
        heading: "Analytical Sample Assays",
        type: "table",
        caption: "Sword Far North & Gossan 115 Significant Assay Results",
        headers: [
          "Sample / Zone ID",
          "Nickel (Ni)",
          "Copper (Cu)",
          "Cobalt (Co)",
          "Target Area",
        ],
        rows: [
          ["06RCP300", "1.28%", "0.43%", "0.213%", "Sword Far North"],
          ["06RCP301", "0.74%", "0.88%", "0.124%", "Sword Far North"],
          ["06RCP302", "1.07%", "0.33%", "0.178%", "Sword Far North"],
          ["06RCP303", "1.33%", "0.07%", "0.222%", "Sword Far North"],
          ["06RCP304", "1.28%", "1.62%", "0.233%", "Sword Far North"],
          [
            "GOSSAN 115 (5 Grabs Avg)",
            "1.14%",
            "0.67%",
            "0.194%",
            "Gossan 115 (Peak sample to 1.62% Cu)",
          ],
        ],
      },
      {
        heading: "Geological Setting & Prospectivity",
        type: "paragraph",
        content:
          "The property is characterized by prominent gossanous surface expressions resulting from the weathering and oxidation of primary sulfide-bearing host rocks. In Newfoundland and Labrador's mineralized terranes, these gossans frequently cap magmatic nickel-copper-cobalt-PGE systems and structurally controlled copper-gold deposits. The high nickel, copper, and cobalt tenors identified in surface sampling indicate high-sulfide carrying capacities in the parent intrusions, providing prime geophysical and drill targets for massive sulfide lenses at depth.",
      },
      {
        heading: "Claim Coordinates & Boundary Map",
        type: "SimpleImage",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1789822620/SwordAndGossan_coordinates_tgkbzx.jpg",
        imageCaption: "SwordAndGossan_coordinates.JPG",
      },
      {
        heading: "Technical Reports & Inquiries",
        type: "paragraph",
        content:
          "Comprehensive exploration reports, assay certificates, GIS claim boundaries, and historical technical documentation are available upon request. For further details, technical evaluations, or acquisition discussions, please contact Stephen Stockley or email chris@miningpropertymaps.com.",
      },
    ],
  },
  // Alaska - Mertz Island Private Island Retreat
  {
    id: "ak-003",
    title: "Mertz Island - Sitka Sound, Alaska",
    summary:
      "Rare 4± acre private island retreat in Alaska's renowned Sitka Sound, just 10 minutes by boat from Sitka. Features two turnkey residences accommodating up to 16 guests, secure private deep-water dock, robust off-grid solar and generator infrastructure, and panoramic views of open coastal waters and protected coves.",
    region: "Alaska, USA",
    image:
      "https://fayranches.com/wp-content/uploads/2026/08/alaska-property-with-land-for-sale-mertz-island.jpg",
    coordinates: [57.0008, -135.3536],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: [
      "Alaska",
      "Private Island",
      "Waterfront",
      "Sitka Sound",
      "Off-Grid",
      "Turnkey",
      "For Sale",
    ],
    quickFacts: [
      { label: "Property Name", value: "Mertz Island" },
      { label: "Location", value: "Sitka Sound, Sitka, Alaska, USA" },
      { label: "Asking Price", value: "USD $3,000,000" },
      { label: "Total Acreage", value: "4.00± Acres (Entire Private Island)" },
      { label: "Main Residence", value: "1,556± SF Custom Pan Abode Home" },
      { label: "Guest Cabin", value: "1,013± SF Waterfront Guest Cabin" },
      { label: "Total Capacity", value: "Accommodates up to 16 guests" },
      { label: "Boat Access", value: "10± minutes from Sitka (~3 miles SW)" },
      {
        label: "Marine Facilities",
        value: "Private deep-water dock, boat ramp & 1,000-lb davit",
      },
      {
        label: "Power System",
        value: "Solar array, battery bank, Victron inverters & 15 kW Generac",
      },
      {
        label: "Water System",
        value: "6,000-gal filtered rainwater cistern + full plumbing",
      },
      {
        label: "Connectivity",
        value: "High-speed Starlink satellite internet",
      },
      { label: "Status", value: "Active Listing — Fully Turnkey" },
    ],
    sections: [
      {
        heading: "Executive Overview",
        type: "paragraph",
        content:
          "Mertz Island is an extraordinary 4± acre private island retreat positioned in the heart of Alaska's renowned Sitka Sound, approximately 3 miles southwest of Sitka (a quick 10± minute boat ride). Combining rugged coastal natural beauty with self-sufficient modern engineering, this rare Pacific Northwest offering features two distinctive turnkey residences, an expansive deep-water dock, full utilities, and dual water outlooks over open ocean swells and a tranquil protected cove.",
      },
      {
        heading: "Turnkey Residential Compound",
        type: "paragraph",
        content:
          "The property comfortably hosts up to sixteen guests across two thoughtfully crafted homes offered 100% turnkey with custom furnishings, linens, kitchenware, laundry facilities, maintenance equipment, and professional tools. The custom-built 1,556± SF Pan Abode main residence sits elevated above the shoreline, framed by warm natural cedar finishes and dual panoramic vistas. Below, nestled steps from the boat dock, sits the 1,013± SF private waterfront guest cabin with direct views across the calm inner bay.",
      },
      {
        heading: "Island & Improvement Specifications",
        type: "table",
        caption: "Mertz Island — Property Attributes & Structural Metrics",
        headers: ["Feature / Metric", "Specification"],
        rows: [
          ["Land Area", "4.00± Acres (Entire Island)"],
          ["Jurisdiction", "Sitka Borough, Alaska, USA"],
          ["Asking Price", "USD $3,000,000"],
          ["Main House Dimensions", "1,556± SF (Pan Abode Cedar Construction)"],
          ["Guest Cabin Dimensions", "1,013± SF (Waterfront Log Cabin)"],
          ["Total Sleeping Capacity", "Up to 16 Guests"],
          [
            "Dock Infrastructure",
            "Heavy-duty private dock with boat ramp & 1,000-lb equipment davit",
          ],
          [
            "Off-Grid Power Generation",
            "15 kW Generac generator, backup Honda generators, solar panels, battery bank & Victron inverters",
          ],
          [
            "Heating & Climate",
            "36,000-BTU multi-zone heat pump & high-efficiency wood stoves",
          ],
          [
            "Water & Waste Infrastructure",
            "6,000-gallon filtered rainwater cistern, dishwasher, hot showers, flush toilets & septic field",
          ],
          ["Communications", "High-speed Starlink satellite broadband"],
          [
            "Outbuildings",
            "Two dedicated maintenance, tool & storage workshops",
          ],
        ],
      },
      {
        heading: "Off-Grid Infrastructure & Self-Sufficiency",
        type: "bullet_list",
        content: [
          "Robust Power Grid: Engineered with a hybrid solar panel array, dedicated deep-cycle battery storage bank, Victron energy inverters, an automatic 15 kW Generac primary generator, and secondary Honda backup units.",
          "Abundant Fresh Water: 6,000-gallon multi-stage filtered rainwater cistern plumbed directly into residential kitchen and bathroom fixtures.",
          "Year-Round Thermal Comfort: High-efficiency wood-burning stove paired with a modern 36,000-BTU heat pump system delivering reliable heating in all Alaskan seasons.",
          "Complete Domestic Conveniences: Full indoor plumbing, hot showers, modern flush toilets, residential laundry (washer & dryer), and certified septic systems.",
          "High-Speed Connectivity: Low-latency Starlink satellite internet facilitating remote executive work, communications, and streaming.",
          "Workshops & Logistics: Dual outbuildings for equipment storage, tool staging, and a shoreline 1,000-pound motorized davit crane for handling skiffs and freight.",
        ],
      },
      {
        heading: "Coastal Ecosystem, Wildlife & Marine Setting",
        type: "paragraph",
        content:
          "Surrounded by old-growth Sitka spruce and western hemlock forest, Mertz Island offers an authentic immersion in Southeast Alaska's coastal ecosystem. Intertidal paths and cedar boardwalks encircle the property, providing front-row access to humpback whales, sea otters, harbor seals, Steller sea lions, Sitka black-tailed deer, and nesting bald eagles. The waters of Sitka Sound are world-renowned for king salmon, silver salmon, halibut, rockfish, and Dungeness crab fishing.",
      },
      {
        heading: "Property Gallery & Visual Survey",
        type: "ImageGallery",
        galleryType: "grid",
        images: [
          {
            src: "https://fayranches.com/wp-content/uploads/2026/08/alaska-property-with-land-for-sale-mertz-island.jpg",
            alt: "Mertz Island Aerial Overview",
            caption:
              "Aerial view of Mertz Island and surrounding Sitka Sound waters.",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2026/08/cove-alaska-mertz-island.jpg",
            alt: "Protected Cove and Mooring",
            caption:
              "Tranquil protected cove with calm waters and shoreline boardwalk.",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2026/08/calm-waters-alaska-mertz-island.jpg",
            alt: "Waterfront Views",
            caption:
              "Panoramic vistas across the pristine Southeast Alaska archipelago.",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2026/08/cedar-walk-alaska-mertz-island.jpg",
            alt: "Cedar Boardwalk",
            caption:
              "Handcrafted cedar boardwalks linking the main residence and waterfront cabin.",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2026/08/main-house-alaska-mertz-island.jpg",
            alt: "Pan Abode Main Residence",
            caption:
              "1,556± SF custom Pan Abode cedar home overlooking Sitka Sound.",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2026/08/cabin-alaska-mertz-island.jpg",
            alt: "Waterfront Guest Cabin",
            caption:
              "1,013± SF guest cabin situated steps from the private dock.",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2026/08/main-house-view-alaska-mertz-island.jpg",
            alt: "Interior Ocean View",
            caption:
              "Vaulted living room with expansive picture windows facing the sound.",
          },
          {
            src: "https://fayranches.com/wp-content/uploads/2026/08/sunset-alaska-mertz-island.jpg",
            alt: "Sitka Sound Sunset",
            caption:
              "Spectacular evening sunsets over the Pacific coastal waters.",
          },
        ],
      },
      {
        heading: "Inquiries & Acquisition Details",
        type: "paragraph",
        content:
          "Offered at USD $3,000,000 fully turnkey. Comprehensive property documentation, utility schematics, and private showing coordination are available upon request. For inquiries, please contact chris@miningpropertymaps.com.",
      },
    ],
  },
  // Arizona - Vicksburg Patented Gold & Metals Mine
  {
    id: "az-002",
    title: "Arizona Patented Gold & Metals Mine - La Paz County",
    summary:
      "Historic 50-acre patented mining estate near Vicksburg, La Paz County, Arizona. Includes 3 patented claims (fee simple title), 2 on-site water wells, established underground & surface infrastructure, 30,000 tons of existing surface ore piles, and an estimated 700,000 tons of proven reserves alongside 3 million tons of unproven metal potential. Offered as an estate sale at $3,000,000.",
    region: "Arizona, USA",
    image:
      "https://i0.wp.com/seeworldnotseaworld.blog/wp-content/uploads/2021/03/phonto.jpg?resize=640%2C467&ssl=1",
    coordinates: [33.729, -113.754],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: [
      "Gold",
      "Silver",
      "Patented Claims",
      "Arizona",
      "La Paz County",
      "Estate Sale",
      "For Sale",
    ],
    quickFacts: [
      { label: "Property Name", value: "Arizona Mine (Vicksburg)" },
      { label: "Location", value: "La Paz County, Arizona, near Vicksburg" },
      { label: "Asking Price", value: "USD $3,000,000" },
      { label: "Sale Type", value: "Estate Sale" },
      { label: "Total Acreage", value: "50 Total Acres" },
      {
        label: "Tenure Type",
        value: "3 Patented Claims (1 Placer, 2 Lode — Fee Simple)",
      },
      { label: "Water Rights/Source", value: "2 Water wells on-site" },
      {
        label: "Existing Infrastructure",
        value: "Existing shafts, adits, and open cuts",
      },
      {
        label: "Mining History",
        value: "Historic producer (operated until 1950)",
      },
      { label: "Surface Ore Piles", value: "30,000 tons on-site" },
      { label: "Proven Reserves", value: "700,000 tons of metals" },
      { label: "Unproven Reserves", value: "3,000,000 tons of metals" },
      {
        label: "Commodities",
        value: "Gold (Au), Silver (Ag) & Polymetallic Metals",
      },
    ],
    sections: [
      {
        heading: "Executive Overview",
        type: "paragraph",
        content:
          "This historic, infrastructure-equipped, and reserve-rich mining property in La Paz County near Vicksburg, Arizona, represents a rare opportunity to acquire 50 total acres of patented mineral land through a motivated estate sale. Unlike unpatented claims subject to federal maintenance and regulatory restrictions, this property encompasses three patented claims (one placer and two lode), conveying deeded fee-simple ownership of both the surface ground and all underlying mineral rights.",
      },
      {
        heading: "Property & Tenure Specifications",
        type: "table",
        caption: "Arizona Patented Mine — Key Property & Transaction Metrics",
        headers: ["Category", "Detail"],
        rows: [
          ["Location", "La Paz County, Arizona, near Vicksburg"],
          ["Size", "50 total acres"],
          [
            "Claims",
            "3 patented mining claims (1 placer, 2 lode) — Fee Simple Title",
          ],
          ["Water", "2 water wells on-site"],
          ["Infrastructure", "Existing shafts, adits, and open cuts"],
          ["History", "Operated until 1950 (rich mining legacy)"],
          ["Existing Ore Piles", "30,000 tons on-site"],
          ["Proven Reserves", "700,000 tons of metals"],
          ["Unproven Reserves", "3 million tons of metals"],
          ["Sale Type", "Estate Sale"],
          ["Asking Price", "USD $3,000,000"],
        ],
      },
      {
        heading: "Key Investment Highlights",
        type: "bullet_list",
        content: [
          "Patented Claims (Fee Simple Title): Deeded fee simple ownership over both surface ground and mineral rights, granting unencumbered private property rights without annual BLM claim maintenance fees or federal Bureau of Land Management extraction royalties.",
          "Established Historical Infrastructure: The property features multiple existing vertical shafts, horizontal adits, and open-cut excavations from commercial production that operated until 1950, significantly reducing initial capital development expenditures and timeline.",
          "Valuable Surface Stockpile: An estimated 30,000 tons of existing ore piles sit readily accessible on the surface, offering near-term processing and cash flow potential substantially higher than the asking price.",
          "High-Tenor Resource Potential: Historical estimates indicate 700,000 tons of proven metal reserves and 3,000,000 tons of unproven exploration upside (subject to independent verification and modern NI 43-101 technical reporting).",
          "Secured Water Supply: Two dedicated on-site water wells provide vital operational water in the arid desert Southwest, a critical asset for heap leach, gravity, or milling circuits.",
          "Compelling Estate Valuation: Offered as an estate sale at an aggressive $3,000,000 purchase price relative to stated in-situ mineral asset valuations.",
        ],
      },
      {
        heading: "Geological Setting & Mining Heritage",
        type: "paragraph",
        content:
          "Situated in the prolific mineral belts of west-central Arizona, the Vicksburg / Plomosa / Harquahala district is famous for high-grade epithermal quartz veins, shear-hosted gold mineralization, and rich placer gravels. The mine operated commercially until 1950, leaving behind substantial underground developments, extensive open-cut workings, and surface ore dumps. The dual presence of both lode vein structures and placer alluvial ground across the patented acreage provides diverse exploration and extraction avenues.",
      },
      {
        heading: "Reserve & Stockpile Summary",
        type: "table",
        caption: "Summary of Mineral Stockpiles & Reserve Estimates",
        headers: ["Classification", "Tonnage", "Status / Development State"],
        rows: [
          [
            "Existing Surface Ore Piles",
            "30,000 Tons",
            "Mined & stockpiled on surface; immediate processing potential",
          ],
          [
            "Proven Metal Reserves",
            "700,000 Tons",
            "Delineated historically via underground workings & test cuts",
          ],
          [
            "Unproven Exploration Upside",
            "3,000,000 Tons",
            "Open along strike and at depth across lode structures",
          ],
        ],
      },
      {
        heading: "Acquisition & Inquiry Details",
        type: "paragraph",
        content:
          "The property is offered as an estate sale at an asking price of USD $3,000,000. All historical maps, claim records, water well data, and site inspection arrangements are available to qualified buyers. For confidentiality, technical documentation, or purchase inquiries, please contact chris@miningpropertymaps.com.",
      },
    ],
  },
  // Yukon - 8 Above Pup Placer Gold Claims (Last Chance Creek, Dawson City)
  {
    id: "yt-001",
    title: "8 Above Pup Placer Gold Claims - Dawson City, Yukon",
    summary:
      "Turnkey 34-claim Klondike placer gold package on 8 Above Pup (Last Chance Creek), just 20 minutes from Dawson City with full cell reception and excellent road access. Features a Class 4 water license (28 claims covered), confirmed bulk sample recovery of 1.1 oz/100 in the creek, bench gold with 1.4 oz/100 at 7m in historical drilling, and virgin ground alongside extensive old workings. Asking $15K per claim OBO ($510,000 total), sold as a group.",
    region: "Yukon, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790503353/WhatsApp_Image_2026-09-22_at_5.57.49_PM_s08qdg.jpg",
    coordinates: [64.017, -139.2],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: [
      "Gold",
      "Placer Gold",
      "Yukon",
      "Klondike",
      "Dawson City",
      "Water License",
      "Bulk Sampling",
      "For Sale",
    ],
    quickFacts: [
      { label: "Property Name", value: "8 Above Pup (Last Chance Creek)" },
      {
        label: "Mining District",
        value: "Dawson Mining District, Klondike, Yukon",
      },
      { label: "Total Claims", value: "34 Claims (Sold as a group)" },
      { label: "Asking Price", value: "$15,000 / Claim OBO ($510,000 Total)" },
      {
        label: "Water License",
        value:
          "Class 4 Water License (28 claims covered; 10-yr renewal pending)",
      },
      {
        label: "Permitted Operations",
        value: "Fording, in-creek containment, creek relocation & settling",
      },
      { label: "Distance from Town", value: "20 minutes from Dawson City" },
      { label: "Cellular Service", value: "Full cell service on claims" },
      { label: "Road Access", value: "Maintained roads and existing trails" },
      {
        label: "Bulk Sampling Yield",
        value: "1.1 oz / 100 in creek (3 bulk samples completed)",
      },
      {
        label: "Bench Drill Hole (1980s)",
        value: "1.4 oz / 100 on bench at 7 meters depth",
      },
      { label: "Ground Status", value: "Virgin ground + historic hand shafts" },
      {
        label: "Inspection / Testing",
        value: "Vendor welcomes pre-purchase testing",
      },
    ],
    sections: [
      {
        heading: "Executive Overview",
        type: "paragraph",
        content:
          "Available for acquisition: a contiguous 34-claim placer gold property located on 8 Above Pup along Last Chance Creek in the historic Klondike mining district, approximately 20 minutes from Dawson City, Yukon. The ground offers an ideal combination of active permitting, proven pay gravels, excellent infrastructure, and strong logistics, including year-round road access and full cellular telephone coverage right on the claims.",
      },
      {
        heading: "Tenure & Licensing Specifications",
        type: "table",
        caption: "8 Above Pup — Property Specifications & Water Rights",
        headers: ["Parameter", "Details"],
        rows: [
          ["Property Name", "8 Above Pup Claims"],
          [
            "Location / Drainage",
            "8 Above Pup, Last Chance Creek (tributary to Hunker Creek)",
          ],
          ["Mining District", "Dawson Mining District, Yukon, Canada"],
          ["Total Placer Claims", "34 Claims (Sold as a single group)"],
          ["Asking Price", "$15,000 CAD per claim OBO ($510,000 Total)"],
          [
            "Water License Status",
            "Class 4 Water License (28 claims active under license)",
          ],
          [
            "License Term",
            "Extended 1-year interim while standard 10-year renewal processes",
          ],
          [
            "Permitted Authorizations",
            "Fording, in-creek water containment, creek relocation, monitoring & settling",
          ],
          [
            "Road Access",
            "High-grade road and trail network suitable for heavy mining equipment",
          ],
          [
            "Connectivity",
            "Direct cellular service available across the claims",
          ],
          [
            "Neighboring Activity",
            "Active commercial placer mining operations on adjacent drainages",
          ],
        ],
      },
      {
        heading: "Bulk Sampling, Testing & Grade Verification",
        type: "bullet_list",
        content: [
          "Creek Bulk Sampling: Three (3) dedicated bulk samples excavated in the creek produced a proven recovery grade of 1.1 ounces of gold per hundred (oz/100).",
          "Bench Exploration Testing: Systematic small-scale test pits confirmed the continuation of gold-bearing pay gravels onto the elevated bench formations.",
          "Documented Historical Drilling: A public-release exploration drill hole from the 1980s intersected high-grade bench gravels returning 1.4 ounces per hundred (oz/100) at a depth of 7 meters.",
          "Long Tom Surface Sampling: Hands-on Long Tom testing across the property has verified coarse and fine placer gold distribution across multiple target areas.",
          "Virgin Ground & Historic Shafts: The ground features extensive unmined virgin cuts alongside early hand shafts from early Klondike prospectors, indicating localized high-grade pay runs.",
          "Pre-Purchase Testing Welcomed: The owner welcomes independent ground truthing, sampling, and mechanical test holes by serious prospective buyers.",
        ],
      },
      {
        heading: "Class 4 Water License & Environmental Approvals",
        type: "paragraph",
        content:
          "Water licensing is one of the most critical and time-intensive hurdles in Yukon placer operations. This property comes equipped with a valuable Class 4 Water License covering 28 claims. The license has already been granted a 1-year operational extension while the comprehensive 10-year renewal is completed through YESAB and the Yukon Water Board. The license authorizes fording, in-creek water containment, creek relocation, and requested monitoring with in-stream settling ponds, enabling immediate operational readiness.",
      },
      {
        heading: "Logistics, Infrastructure & Operational Setting",
        type: "paragraph",
        content:
          "Unlike remote fly-in or winter-road only placer properties, 8 Above Pup is located just a 20-minute drive from Dawson City via well-established roads and access trails. The presence of full cell service directly on the claims provides exceptional safety, logistics coordination, and operational efficiency. The surrounding Last Chance and Hunker Creek valleys host active, commercial placer operations with ready access to heavy equipment mechanics, fuel delivery, welding services, and mining supply depots in Dawson.",
      },
      {
        heading: "Claim Maps & Spatial Survey",
        type: "ImageGallery",
        galleryType: "grid",
        images: [
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790503353/WhatsApp_Image_2026-09-22_at_5.57.49_PM_s08qdg.jpg",
            alt: "8 Above Pup Claim Boundary Map",
            caption:
              "Yukon Mining Recorder claim map detailing the 8 Above Pup claim block (claims 8A 1 to 8A 10 and adjoining tenure).",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790503353/WhatsApp_Image_2026-09-22_at_5.57.36_PM_e4z9wz.jpg",
            alt: "Last Chance Creek Regional Placer Context",
            caption:
              "Regional map showing the 8 Above Pup claim block in cyan relative to Hunker Creek, Unexpected, and Temperance Hill.",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790503353/WhatsApp_Image_2026-09-22_at_5.57.29_PM_q9qzna.jpg",
            alt: "Dawson City & Tintina Fault Mining District",
            caption:
              "Broad district-scale geological and placer map highlighting proximity to Dawson City, King Solomon Dome, and Tintina Fault.",
          },
        ],
      },
      {
        heading: "Acquisition Terms & Inspection Inquiries",
        type: "paragraph",
        content:
          "Asking price is $15,000 CAD per claim OBO ($510,000 total). All 34 claims must be acquired together as a single block. Title transfers, water license assignment paperwork, and pre-purchase testing arrangements are available upon contact. For further details, inspection dates, or acquisition discussions, please contact chris@miningpropertymaps.com.",
      },
    ],
  },
  {
    id: "ma-002",
    type: "project",
    title: "Morocco Agates - Ahouli, Midelt",
    summary:
      "Natural Moroccan agate specimens from Ahouli near the city of Midelt, Drâa-Tafilalet region, Morocco. Formed approximately 150 million years ago during the Jurassic period. Specific location coordinates and full technical details to come.",
    region: "Drâa-Tafilalet, Morocco",
    image:
      "https://res.cloudinary.com/dfytfu2jq/video/upload/v1790756531/WhatsApp_Video_2026-09-29_at_12.47.08_AM_cqjlhp.jpg",
    coordinates: [32.8167, -4.6167],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: [
      "Agates",
      "Gemstones",
      "Minerals",
      "Ahouli",
      "Midelt",
      "Morocco",
      "For Sale",
    ],
    quickFacts: [
      { label: "Material / Specimen", value: "Moroccan Agates" },
      { label: "Locality", value: "Ahouli, City of Midelt" },
      { label: "Region", value: "Drâa-Tafilalet, Morocco" },
      { label: "Formation Age", value: "~150 Million Years Old" },
      { label: "Status", value: "Specific location & details to come" },
    ],
    sections: [
      {
        heading: "Overview & Geological Origin",
        type: "paragraph",
        content:
          "These natural agate samples originate from Ahouli near the city of Midelt in the Drâa-Tafilalet region of Morocco. The geological formation of this type of agate specimen dates back approximately 150 million years. Specific location details and comprehensive technical specifications are forthcoming.",
      },
      {
        heading: "Key Details",
        type: "bullet_list",
        content: [
          "Origin: Ahouli, City of Midelt, Drâa-Tafilalet region, Morocco.",
          "Geological Age: Approximately 150 million years old (Late Jurassic formation).",
          "Update Notice: Specific location data and further project details to come.",
        ],
      },
      {
        heading: "Specimen Video Inspection Gallery",
        type: "paragraph",
        content:
          "Video documentation of the Moroccan agate samples from Ahouli, Midelt:",
        VideoLinks: [
          {
            title: "Morocco Agate Sample — Video 1",
            url: "https://res.cloudinary.com/dfytfu2jq/video/upload/v1790756531/WhatsApp_Video_2026-09-29_at_12.47.08_AM_cqjlhp.mp4",
          },
          {
            title: "Morocco Agate Sample — Video 2",
            url: "https://res.cloudinary.com/dfytfu2jq/video/upload/v1790756524/WhatsApp_Video_2026-09-29_at_12.46.44_AM_ofrgsn.mp4",
          },
          {
            title: "Morocco Agate Sample — Video 3",
            url: "https://res.cloudinary.com/dfytfu2jq/video/upload/v1790756522/WhatsApp_Video_2026-09-29_at_12.46.52_AM_glscev.mp4",
          },
          {
            title: "Morocco Agate Sample — Video 4",
            url: "https://res.cloudinary.com/dfytfu2jq/video/upload/v1790756522/WhatsApp_Video_2026-09-29_at_12.41.12_AM_3_magf4p.mp4",
          },
          {
            title: "Morocco Agate Sample — Video 5",
            url: "https://res.cloudinary.com/dfytfu2jq/video/upload/v1790756521/WhatsApp_Video_2026-09-29_at_12.47.08_AM_1_dhanos.mp4",
          },
          {
            title: "Morocco Agate Sample — Video 6",
            url: "https://res.cloudinary.com/dfytfu2jq/video/upload/v1790756521/WhatsApp_Video_2026-09-29_at_12.47.08_AM_3_kfimpc.mp4",
          },
          {
            title: "Morocco Agate Sample — Video 7",
            url: "https://res.cloudinary.com/dfytfu2jq/video/upload/v1790756520/WhatsApp_Video_2026-09-29_at_12.41.12_AM_2_zfg252.mp4",
          },
          {
            title: "Morocco Agate Sample — Video 8",
            url: "https://res.cloudinary.com/dfytfu2jq/video/upload/v1790756520/WhatsApp_Video_2026-09-29_at_12.41.12_AM_1_ulrxap.mp4",
          },
          {
            title: "Morocco Agate Sample — Video 9",
            url: "https://res.cloudinary.com/dfytfu2jq/video/upload/v1790756520/WhatsApp_Video_2026-09-29_at_12.47.08_AM_2_hqhivr.mp4",
          },
          {
            title: "Morocco Agate Sample — Video 10",
            url: "https://res.cloudinary.com/dfytfu2jq/video/upload/v1790756518/WhatsApp_Video_2026-09-29_at_12.47.08_AM_4_qfeonp.mp4",
          },
          {
            title: "Morocco Agate Sample — Video 11",
            url: "https://res.cloudinary.com/dfytfu2jq/video/upload/v1790756516/WhatsApp_Video_2026-09-29_at_12.41.12_AM_rtzhqy.mp4",
          },
        ],
      },
    ],
  },
  {
    id: "bc-006",
    type: "project",
    title: "Remote Sensing - Spectral Analysis / LiDAR (Sample Cases)",
    summary:
      "Sample cases demonstrating Remote Sensing — Spectral Analysis (NDVI and Iron Oxide B4/B2 band ratio derived from Sentinel satellite imagery at BC MINFILE 082JSW018) and LiDAR-derived Digital Terrain Modelling (DTM at BC MINFILE 093F 037) in British Columbia.",
    region: "British Columbia, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790758749/Iron_Oxide_yajocz.jpg",
    coordinates: [53.184, -124.868],
    isForSale: false,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: [
      "Remote Sensing",
      "Spectral Analysis",
      "LiDAR",
      "Sentinel Imagery",
      "NDVI",
      "Iron Oxide",
      "DTM",
      "GIS",
    ],
    quickFacts: [
      {
        label: "Category",
        value: "Remote Sensing — Spectral Analysis / LiDAR",
      },
      { label: "Satellite Sensor", value: "Sentinel Imagery (NDVI & B4/B2)" },
      { label: "Spectral Location", value: "BC MINFILE 082JSW018" },
      {
        label: "Terrain Model",
        value: "Digital Terrain Model (DTM) from LiDAR",
      },
      { label: "LiDAR Location", value: "BC MINFILE 093F 037" },
    ],
    sections: [
      {
        heading: "Overview — Remote Sensing, Spectral Analysis & LiDAR",
        type: "paragraph",
        content:
          "Sample cases illustrating Adamson Geomatics' capabilities in satellite-based spectral analysis and airborne LiDAR terrain modelling across mineral occurrences in British Columbia.",
        links: [
          {
            textPreview:
              "BC MINFILE 082JSW018 — Spectral Analysis Location Details",
            url: "https://minfile.gov.bc.ca/summary.aspx?minfilno=082JSW018",
          },
          {
            textPreview: "BC MINFILE 093F 037 — LiDAR DTM Location Details",
            url: "https://minfile.gov.bc.ca/summary.aspx?minfilno=093F++037",
          },
        ],
      },
      {
        heading: "Sample Deliverables & Technical Breakdown",
        type: "bullet_list",
        content: [
          "NDVI Derived from Sentinel Imagery (BC MINFILE 082JSW018): Normalized Difference Vegetation Index where greener areas indicate healthy vegetation density.",
          "Iron Oxide Spectral Analysis (B4/B2) Derived from Sentinel Imagery (BC MINFILE 082JSW018): Band ratio B4/B2 highlighting hydrothermal alteration and gossanous zones where red areas show strongest iron oxide response.",
          "Digital Terrain Model (DTM) Derived from LiDAR (BC MINFILE 093F 037): High-resolution bare-earth terrain visualization revealing underlying structural lineaments and topography.",
        ],
      },
      {
        heading: "NDVI Derived from Sentinel Imagery (MINFILE 082JSW018)",
        type: "SimpleImage",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790758749/NDVI_ekagwl.jpg",
        imageCaption:
          "Screenshot of NDVI derived from Sentinel Imagery (more green means healthy vegetation). Location: BC MINFILE 082JSW018.",
        links: [
          {
            textPreview: "View Location Detail — BC MINFILE 082JSW018",
            url: "https://minfile.gov.bc.ca/summary.aspx?minfilno=082JSW018",
          },
        ],
      },
      {
        heading:
          "Iron Oxide Spectral Analysis (B4/B2) — Sentinel Imagery (MINFILE 082JSW018)",
        type: "SimpleImage",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790758749/Iron_Oxide_yajocz.jpg",
        imageCaption:
          "Screenshot of Iron Oxide spectral analysis (B4/B2) derived from Sentinel Imagery (red areas are where iron oxide is showing up strongest). Location: BC MINFILE 082JSW018.",
        links: [
          {
            textPreview: "View Location Detail — BC MINFILE 082JSW018",
            url: "https://minfile.gov.bc.ca/summary.aspx?minfilno=082JSW018",
          },
        ],
      },
      {
        heading:
          "Digital Terrain Model (DTM) Derived from LiDAR (MINFILE 093F 037)",
        type: "SimpleImage",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790758750/lidar_blackwater_wxdfmb.png",
        imageCaption:
          "DTM derived from LiDAR for bare-earth topographic and structural visualization. Location: BC MINFILE 093F 037.",
        links: [
          {
            textPreview: "View Location Detail — BC MINFILE 093F 037",
            url: "https://minfile.gov.bc.ca/summary.aspx?minfilno=093F++037",
          },
        ],
      },
    ],
  },
  {
    id: "bc-007",
    type: "project",
    title: "Similkameen River Gold Claims - Princeton, BC (Claims #1141103 & #1141104)",
    summary:
      "200-acre placer gold property (4 cells) situated along the historic Similkameen River just upstream of the Copper Mountain Mine near Princeton, BC. Features extensive virgin ground yielding nuggets and coarse pickers, excellent backcountry Jeep/ATV road access just kilometers from the highway, established campsites, and outstanding hunting and fishing. Asking $7,500 CAD for the entire 200 acres.",
    region: "British Columbia, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790761075/772956438_1054338653840667_2331272559754756874_n_jhjivn.jpg",
    coordinates: [49.335, -120.535],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: [
      "Gold",
      "Placer Gold",
      "Similkameen River",
      "Princeton",
      "Copper Mountain",
      "BC Placer",
      "For Sale",
    ],
    quickFacts: [
      { label: "Property Name", value: "Similkameen River Placer Gold Claim" },
      { label: "Tenure Number", value: "Claims #1141103 & #1141104" },
      { label: "Location", value: "Similkameen River, near Princeton, BC" },
      { label: "Landmark", value: "Just above Copper Mountain Mine" },
      { label: "Claim Size", value: "4 Cells (approx. 200 Acres total)" },
      { label: "Asking Price", value: "$7,500 CAD for all 200 acres" },
      { label: "Gold Character", value: "Nuggets and coarse pickers reported" },
      { label: "Ground Status", value: "Abundant virgin placer ground" },
      {
        label: "Access",
        value: "Jeep / ATV backcountry road, few km off highway",
      },
      {
        label: "Camp & Recreation",
        value: "Multiple campsites, prime fishing & hunting",
      },
    ],
    sections: [
      {
        heading: "Executive Summary",
        type: "paragraph",
        content:
          "Available for acquisition: a 200-acre placer gold property comprising four (4) mineral cells (Claims #1141103 & #1141104) located on the renowned Similkameen River just above the active Copper Mountain Mine near Princeton, British Columbia. The ground offers an exceptional combination of authentic placer gold production potential with nuggets and pickers, abundant virgin gravel bars, convenient backcountry vehicle access only a few kilometers off the highway, and established campsite infrastructure in a world-class recreational corridor.",
      },
      {
        heading: "Tenure & Property Specifications",
        type: "table",
        caption: "Similkameen River Placer Claims #1141103 & #1141104 — Tenure Overview",
        headers: ["Parameter", "Specification"],
        rows: [
          ["Tenure Number", "Claims #1141103 & #1141104"],
          ["Location", "Similkameen River, Princeton, British Columbia"],
          [
            "Relative Position",
            "Directly upstream / just above Copper Mountain Mine",
          ],
          [
            "Cell Configuration",
            "4 Mineral Cells (each cell approx. 50 acres)",
          ],
          ["Total Area", "Approximately 200 Acres (81 Hectares)"],
          [
            "Asking Price",
            "$7,500 CAD (Full ownership of all 4 cells / 200 acres)",
          ],
          [
            "Mineral Rights",
            "Placer Gold rights in good standing with Mineral Titles Online (MTO)",
          ],
          [
            "Ground Condition",
            "Significant virgin ground with unworked river bars and benches",
          ],
          ["Gold Occurrence", "Coarse nuggets, pickers, and flood gold"],
          [
            "Access",
            "Jeep, truck, or ATV trail, located a few kilometers off main highway",
          ],
          [
            "Camping Infrastructure",
            "Multiple established campsites directly on or adjacent to claims",
          ],
          [
            "Recreational Amenities",
            "World-class trout fishing and big-game hunting",
          ],
        ],
      },
      {
        heading: "Gold Potential & Ground Conditions",
        type: "bullet_list",
        content: [
          "Proven Historic River: The Similkameen River is celebrated in British Columbia mining history for yielding both coarse placer gold and platinum.",
          "Nuggets and Pickers: Sampling on the claim and surrounding river gravels has yielded coarse gold nuggets and heavy pickers suitable for hand panning, sluicing, and highbanking.",
          "Abundant Virgin Ground: Extensive sections of the 200-acre package contain unworked river benches, inside gravel bars, and bedrock crevices that have never been commercially worked.",
          "Favorable Deposition: Located along natural hydraulic drop zones and bends just upstream of Copper Mountain, creating continuous seasonal replenishment during spring freshet.",
        ],
      },
      {
        heading: "Backcountry Access, Camping & Recreation",
        type: "paragraph",
        content:
          "The claim is readily accessible just a few kilometers off the main highway via a good backcountry road suitable for a 4x4 Jeep, pickup truck, or ATV. Multiple natural camping clearings are situated right near the river, making it ideal for extended prospecting trips, summer family camping, or seasonal base operations. The Similkameen corridor is renowned for premier rainbow trout fishing, outdoor hiking, and fall hunting.",
      },
      {
        heading: "Field Photography & Claim Gallery",
        type: "ImageGallery",
        galleryType: "grid",
        images: [
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790761075/772956438_1054338653840667_2331272559754756874_n_jhjivn.jpg",
            alt: "Similkameen River Placer Claim Overview",
            caption:
              "Scenic river gravels and valley setting along the Similkameen River above Copper Mountain Mine.",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790761076/769051833_1350275163902189_4441383600101370129_n_chodpy.jpg",
            alt: "Placer Gravel Bars and Stream Channel",
            caption:
              "Active river bar and gravel deposits with unworked pay gravels along the claim.",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790761076/772697730_2389414464916275_2033782215873486245_n_jhpfzp.jpg",
            alt: "River Bedrock & Gold Traps",
            caption:
              "Bedrock crevices and natural gold traps exposed along the river bank.",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790761077/771796440_2122062322020464_4559100326425158528_n_r830bp.jpg",
            alt: "Panning and Sampling Spot",
            caption:
              "Sampling and panning location along the Similkameen claim area.",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790761078/771751647_1043551218034549_8376066125530878117_n_aieqkt.jpg",
            alt: "Backcountry Road and Campsite Access",
            caption:
              "Backcountry Jeep/ATV trail access leading directly into the property and camp clearings.",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790761078/773950294_2113097152951955_1238438227905465339_n_in4xm5.jpg",
            alt: "Camping Area on Claim",
            caption:
              "Campsite location with riverfront views on Claims #1141103 & #1141104.",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1790761079/772327682_1801385857686243_6087897977477144810_n_nhwtoz.jpg",
            alt: "Claim Map & MTO Cells (Claims #1141103 & #1141104)",
            caption:
              "Mineral Titles Online (MTO) map layout showing the 4 claim cells along the Similkameen River.",
          },
        ],
      },
      {
        heading: "Acquisition Terms & Transfer Details",
        type: "paragraph",
        content:
          "The asking price is $7,500 CAD for the entire 200-acre (4 cells) property (Claims #1141103 & #1141104). Transfer of ownership is conducted seamlessly through the British Columbia Mineral Titles Online (MTO) registry system. For purchase inquiries, claim transfer details, or site access coordinates, please contact chris@miningpropertymaps.com.",
      },
    ],
  },
  {
    id: "za-001",
    type: "project",
    title:
      "Stibium Mining Opportunity - Limpopo, South Africa (Gold & Antimony)",
    summary:
      "Producing gold and critical-mineral antimony asset covering ~9,500 hectares in the Murchison Greenstone Belt, Limpopo Province, South Africa. Boasts 50+ years of operational history with active tailings mining at 60 ktpm, JORC-compliant resources of ~1.0 Moz Gold and ~280,000 tonnes Antimony (~10% of global known reserves), and an aggressive exploration campaign targeting up to 1.0 Mt Sb. Seeking US$80M primary capital on an estimated US$450M going-concern valuation, with a clear path to a secondary exit of up to US$250M for up to a 74% stake.",
    region: "Limpopo, South Africa",
    image:
      "https://wildsafariguide.com/wp-content/uploads/2021/01/limpopo_great-limpopo--scaled.jpg",
    coordinates: [-23.95, 30.61],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: [
      "Gold",
      "Antimony",
      "Critical Minerals",
      "South Africa",
      "Limpopo",
      "Murchison Belt",
      "JORC Resource",
      "Producing Mine",
      "For Sale",
      "Investment Opportunity",
    ],
    quickFacts: [
      { label: "Location", value: "Limpopo Province, South Africa" },
      { label: "Geological Belt", value: "Murchison Greenstone Belt" },
      {
        label: "Property Size",
        value: "Approx. 9,500 Hectares (Mining Lease)",
      },
      { label: "Commodities", value: "Gold (Au) & Antimony (Sb)" },
      {
        label: "Development Stage",
        value: "Producing Asset (50+ Years History)",
      },
      {
        label: "Current Mining Rate",
        value: "60,000 tonnes / month (TF2 Dump)",
      },
      { label: "JORC Gold Resource", value: "~1,000,000 ounces (~1.0 Moz Au)" },
      {
        label: "JORC Antimony Resource",
        value: "~280,000 tonnes Sb (~10% global reserves)",
      },
      {
        label: "Exploration Target",
        value: "Expanding Sb to 1,000,000 tonnes (1.0 Mt)",
      },
      {
        label: "2024 EBITDA",
        value: "> US$10 Million (Record gold production)",
      },
      {
        label: "Antimony EBITDA Upside",
        value: "+US$70M to US$80M annual EBITDA projected",
      },
      {
        label: "Going-Concern Valuation",
        value: "~US$450 Million (5x EBITDA multiple)",
      },
      {
        label: "Capital Raise Structure",
        value: "Seeking US$80M (Equity ~18% or loan + offtake)",
      },
      {
        label: "Exit Horizon",
        value: "Secondary exit up to US$250M (up to 74% stake)",
      },
      {
        label: "Ownership Structure",
        value: "74% Seller-Owned / 26% BEE Partner Trust",
      },
    ],
    sections: [
      {
        heading: "Executive Investment Overview",
        type: "paragraph",
        content:
          "The Stibium Mining Opportunity represents a rare, brownfield producing mining complex located within the renowned Murchison Greenstone Belt in Limpopo Province, South Africa. Encompassing approximately 9,500 hectares of contiguous mining lease, the property pairs an established gold production base (50+ years operational history) with a world-scale antimony endowment comprising ~10% of total known global reserves. With antimony now classified worldwide as an urgent, strategic critical mineral (essential for defense, munitions, solar glass, and grid-scale liquid metal batteries), this asset provides immediate positive cash flow alongside extraordinary geopolitical and commercial leverage.",
      },
      {
        heading: "Project Key Metrics & JORC Resource Endowment",
        type: "table",
        caption:
          "Stibium Mining Project — Key Metrics & Resource Specifications",
        headers: ["Metric", "Details"],
        rows: [
          [
            "Location",
            "Limpopo Province, South Africa (Murchison Greenstone Belt)",
          ],
          [
            "Property Size",
            "Approximately 9,500 hectares (active mining lease area)",
          ],
          ["Primary Commodities", "Gold (Au) and Antimony (Sb)"],
          [
            "Development Stage",
            "Producing gold asset with 50+ years operational history; active underground & surface operations",
          ],
          [
            "Current Production Rate",
            "TF2 tailings dump mining at 60,000 tonnes per month (60 ktpm)",
          ],
          ["JORC Compliant Resource (Gold)", "~1,000,000 ounces (~1.0 Moz Au)"],
          [
            "JORC Compliant Resource (Antimony)",
            "~280,000 tonnes Sb (~10% of global known reserves)",
          ],
          [
            "Exploration Target",
            "Expanding the antimony resource up to 1,000,000 tonnes (1.0 Mt Sb)",
          ],
          [
            "Resource Head Grades",
            "Specific in-situ g/t and % head grades pending release of updated JORC technical report",
          ],
          [
            "Permitting & Tenure",
            "Fully permitted and licensed for both underground operations and tailings retreatment",
          ],
          [
            "Current Ownership",
            "74% Seller-Owned, 26% Broad-Based BEE Partner Trust",
          ],
        ],
      },
      {
        heading: "Exploration & Drilling Summary",
        type: "bullet_list",
        content: [
          "Extensive Historical Work: Deep underground infrastructure, shafts, and processing history spanning more than five decades in the mineralized Murchison Greenstone Belt.",
          "Aggressive Active Campaign: Ongoing exploration programme comprising high-resolution ground and airborne geophysics coupled with systematic diamond core drilling.",
          "Drill Holes & Assay Status: Active diamond drilling is focused on expanding antimony resources toward the 1.0 Mt milestone while updating gold block models. Individual drill hole intervals and assay tables are being compiled into a revised JORC-compliant resource statement currently underway.",
          "Rehabilitation & Shaft Access: Dedicated capital is allocated to re-opening historical gold and antimony shafts, granting direct access to delineated open-pit and underground reserves.",
        ],
      },
      {
        heading: "Mining, Processing & Financial Highlights",
        type: "bullet_list",
        content: [
          "Established Cash Flow Base: Achieved record gold production in 2024, delivering annual EBITDA in excess of US$10 million.",
          "Critical Mineral Upside: Developing the large-scale antimony asset provides substantial strategic commodity exposure, projected to add an estimated US$70M to US$80M to annual EBITDA.",
          "Proprietary Processing Technology: In-house tailings/slag extraction technology engineered to increase metallurgical recovery rates from the historical industry benchmark of ~35% to 55%+.",
          "Security of Tenure: Mining rights and environmental authorizations are fully active, compliant, and in good standing with South African regulatory authorities.",
          "Valuation & Entry Multiple: Going-concern valuation estimated at ~US$450 million based on an attractive 5x EBITDA multiple (excluding extensive in-situ mineral resource valuation).",
          "Exit Horizon & Secondary Path: Clear pathway to a secondary liquidity exit of up to US$250 million for up to a 74% controlling equity stake.",
        ],
      },
      {
        heading: "Capital Raise Structure & Use of Proceeds",
        type: "table",
        caption: "Stibium Mining — US$80M Capital Raise Allocation",
        headers: ["Allocation Tranche", "Amount (USD)", "Strategic Objective"],
        rows: [
          [
            "Longwall Shaft Development",
            "US$60,000,000",
            "Development of open-pit and high-grade underground reserves via Longwall shaft infrastructure",
          ],
          [
            "Exploration & Shaft Rehabilitation",
            "US$10,000,000",
            "Diamond drilling to expand Sb resource to 1 Mt and re-opening historical production shafts",
          ],
          [
            "Proprietary Extraction Tech",
            "US$10,000,000",
            "Refining and patenting proprietary tailings recovery technology (55%+ recovery benchmark)",
          ],
          [
            "Total Capital Raise",
            "US$80,000,000",
            "Minority equity (~18%) or repayable debt structure with commercial offtake rights",
          ],
        ],
      },
      {
        heading: "Project Imagery",
        type: "ImageGallery",
        galleryType: "grid",
        images: [
          {
            src: "https://wildsafariguide.com/wp-content/uploads/2021/01/limpopo_great-limpopo--scaled.jpg",
            alt: "Limpopo Province Regional Setting",
            caption:
              "Regional setting of Limpopo Province, South Africa, home to the mineral-rich Murchison Greenstone Belt.",
          },
          {
            src: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/46/7e/fd/caption.jpg?w=500&h=400&s=1",
            alt: "Limpopo Province Terrain and Mining Corridor",
            caption:
              "Limpopo mining corridor landscape, regional infrastructure, and logistics setting.",
          },
        ],
      },
    ],
  },
  {
    id: "or-002",
    type: "project",
    title: "Burnt River Gold Placer Claims - Baker County, Oregon",
    summary:
      "40 acres of active gold placer ground on the Burnt River in Baker County, Oregon, comprising two adjoining 20-acre BLM claims (Split Burnt Gold & Big Gold #1). Features USGS/DOGAMI Oregon Mining Company gold occurrence mapped directly on the claim, historic testing averaging ~0.31 g fine Au/yd³ (850 fine coarse gold), extensive river frontage, shallow bedrock traps, and an ancient high-channel placer exploration target. 700-PM suction dredging permitted July 31 through October 31.",
    region: "Oregon, USA",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/d/d3/Burnt_River_Canyon_%28Baker_County%2C_Oregon_scenic_images%29_%28bakDA0050a%29.jpg",
    coordinates: [44.55, -117.62],
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    tags: [
      "Gold",
      "Placer Gold",
      "Coarse Gold",
      "Oregon",
      "Baker County",
      "Burnt River",
      "BLM Claims",
      "For Sale",
      "Suction Dredging",
    ],
    quickFacts: [
      { label: "Property Name", value: "Burnt River Gold Placer Claims" },
      {
        label: "Total Acreage",
        value: "40.00 Acres (Two adjoining 20-acre claims)",
      },
      {
        label: "Claim 1",
        value: "SPLIT BURNT GOLD (OR106701451) — 20 Acres (T12S, R41E, Sec 3)",
      },
      {
        label: "Claim 2",
        value: "BIG GOLD #1 (OR106701450) — 20 Acres (T12S, R41E, Sec 4)",
      },
      { label: "Location", value: "Upper Burnt River, Baker County, Oregon" },
      { label: "Land Management", value: "Bureau of Land Management (BLM)" },
      {
        label: "Commodity",
        value: "Placer Gold (Very coarse nuggets, pickers & fine gold)",
      },
      { label: "Gold Purity", value: "Approximately 850 Fine" },
      {
        label: "Historic Grade",
        value: "Approx. 0.31 g fine gold / yd³ (historic test average)",
      },
      {
        label: "Historic Production",
        value: "300+ oz reported from single 8-day cleanup",
      },
      {
        label: "Dredging Window",
        value: "700-PM Dredging: July 31 - October 31 Season",
      },
      {
        label: "Purchase Price",
        value: "$88,000 Total for Both Claims (40 Acres)",
      },
      {
        label: "Guarantee",
        value: "One-Year Written Mineral Rights Guarantee",
      },
      { label: "Status", value: "Active BLM Placer Claims For Sale" },
    ],
    sections: [
      {
        heading: "Property & Acquisition Overview",
        type: "paragraph",
        content:
          "Offered at $88,000 for both claims totaling 40 acres, the Burnt River Gold Placer package consists of two contiguous, active 20-acre federal placer mining claims located on BLM-managed land in Baker County, Oregon. Split Burnt Gold (OR106701451; T12S, R41E, Section 3) and Big Gold #1 (OR106701450; T12S, R41E, Section 4) cover proven alluvial ground along the prolific Burnt River corridor, directly encompassing a documented USGS/DOGAMI Oregon Mining Company gold occurrence. The property benefits from 700-PM suction dredging authorization with an active seasonal window running from July 31 through October 31.",
      },
      {
        heading: "Historic Oregon Mining Company Records & Drilling",
        type: "table",
        caption: "Historic Oregon Mining Company Testing & Exploration Records",
        headers: ["Parameter / Metric", "Documented Historic Record"],
        rows: [
          [
            "Historic Drill Holes",
            "50-60 placer drill holes completed across the deposit",
          ],
          [
            "Verification Caissons",
            "7 caisson verification test pits sunk to bedrock",
          ],
          [
            "Historic Drill Test Grade",
            "Equivalent to approximately 0.31 grams fine gold per cubic yard",
          ],
          [
            "Gold Fineness & Character",
            "Very coarse gold — approximately 850 fine",
          ],
          [
            "Bedrock Gold Distribution",
            "Most gold reported within 5 ft of bedrock; ~50% directly on bedrock",
          ],
          [
            "Proven Strike Length",
            "Approximately 1¼ miles historically reported as proven by drilling and shafts",
          ],
          [
            "Peak Cleanup Record",
            "300+ ounces of gold reported from one historic 8-day cleanup",
          ],
          [
            "Active Neighbor Operations",
            "Commercial active placer mining operation immediately upstream",
          ],
        ],
      },
      {
        heading: "Geological Setting & Key Property Features",
        type: "bullet_list",
        content: [
          "Direct USGS/DOGAMI Mapped Occurrence: The official USGS/DOGAMI Oregon Mining Company gold occurrence is mapped directly on Split Burnt Gold in Section 3.",
          "Substantial Exposed Bedrock: Excellent stretch of the Burnt River featuring exposed and shallow bedrock with extensive cracks, crevices, potholes, and natural hydraulic gold traps.",
          "Inside-Bend Placer Ground: Classic hydrodynamic inside river bends coupled with wider alluvial bars that decelerate gold-bearing gravels and concentrate heavy precious metals.",
          "Proven Coarse Gold Character: Historic records describe heavy, coarse placer gold with roughly 50% sitting directly on the bedrock surface and the remainder concentrated in the lowest 5 feet.",
          "Ancient High-Channel Exploration Target: The Upper Burnt River is documented for elevated older/terrace river channels situated above the modern drainage. Nearby historic operations such as the Dry Horseshoe Placer and elevated river cobbles along the canyon provide strong evidence of high-terrace gold gravels across the upper bench of Split Burnt Gold.",
          "River Frontage & Accessibility: Direct river frontage with excellent road access suitable for standard 4x4 vehicles, trucks, and recreational gear, alongside a large, level camping clearing directly on BLM land.",
        ],
      },
      {
        heading: "Suction Dredging & Regulatory Framework",
        type: "paragraph",
        content:
          "The claims are situated in Oregon's designated 700-PM suction dredging zone, providing an established annual dredging season from July 31 through October 31. This allows permitted suction dredge operators to vacuum exposed bedrock crevices, gravel bars, and deep river pockets during peak low-water summer and autumn conditions.",
      },
      {
        heading: "Experience, Services & Mineral Rights Guarantee",
        type: "bullet_list",
        content: [
          "One-Year Mineral Rights Guarantee: Every mining claim sold includes a written One-Year Mineral Rights Guarantee (full terms provided upon transfer).",
          "Decades of Practical Expertise: The claim locator was raised on a California hard-rock gold mine, has panned and prospected gold since age five, and possesses eight years of specialized mining law study.",
          "Turnkey Mining Services: Staking, location documentation, corner and boundary monumentation, claim leasing, and guided mining adventures are available.",
          "Regulatory Notice: Historical drilling, testing, and production figures are cited directly from historic Oregon Mining Company archives. Because the individual historic drill-hole assay collar sheet has not been located, historic grades are provided for historical context and are not represented as modern NI 43-101 compliant reserve estimates.",
        ],
      },
      {
        heading: "Field & Regional Imagery",
        type: "ImageGallery",
        galleryType: "grid",
        images: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Burnt_River_Canyon_%28Baker_County%2C_Oregon_scenic_images%29_%28bakDA0050a%29.jpg",
            alt: "Burnt River Canyon, Baker County, Oregon",
            caption:
              "Scenic Burnt River Canyon in Baker County, Oregon, showing bedrock exposures and placer gravel settings along the river corridor.",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Burnt_River_dam.jpg",
            alt: "Upper Burnt River Reservoir & Watershed Setting",
            caption:
              "Upper Burnt River watershed and valley terrain upstream in Baker County, Oregon.",
          },
        ],
      },
      {
        heading: "Purchase & Inquiries",
        type: "paragraph",
        content:
          "Offered at $88,000 for both 20-acre claims (40 acres total: Split Burnt Gold OR106701451 & Big Gold #1 OR106701450). For purchase inquiries, BLM assignment documentation, claim transfer paperwork, or GPS coordinates, please contact chris@miningpropertymaps.com. Serious inquiries welcome.",
      },
    ],
  },
  {
    id: "bc-008",
    type: "project",
    title: "Howe Copper Property - British Columbia",
    summary:
      "The Howe Copper Property is a 334.29-hectare historic copper-silver-gold-molybdenum-bismuth exploration property on Mount Donaldson, on British Columbia's Sunshine Coast, approximately 55 km northwest of Vancouver. The property encompasses the Howe Copper, Howe Copper North West (Slippery Lake), and HCM 1 mineral occurrences. It hosts an approximately 500 m diameter mineralized muscovite-granite porphyry stock, at least 11 historically explored quartz-vein systems, underground workings, surface trenches, and historical diamond drilling. Reported historical results include 8.26% Cu, 99.5 g/t Ag, and 0.10% Mo over an average vein width of approximately 0.84 m, alongside select samples exceeding 50% Cu and locally exceeding 900 g/t Ag. The property offers complementary porphyry-style and structurally controlled high-grade vein exploration targets, together with potential for collectible quartz and sulphide mineral specimens.",
    region: "British Columbia, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793094568/W4_IMG_0121_pqkjih.jpg",
    coordinates: [49.75, -123.7],
    isForSale: true,
    author: "Aurora Gold and Gravels Inc.",
    contactEmail: undefined, // No email address provided in the source
    date: undefined,
    tags: [
      "Copper",
      "Silver",
      "Gold",
      "Molybdenum",
      "Bismuth",
      "Porphyry",
      "Quartz Veins",
      "Polymetallic",
      "Mineral Specimens",
      "Exploration Property",
      "For Sale",
    ],
    quickFacts: [
      {
        label: "Property",
        value: "Howe Copper Property",
      },
      {
        label: "Property Area",
        value: "334.29 hectares",
      },
      {
        label: "Location",
        value: "Mount Donaldson, Sunshine Coast, British Columbia",
      },
      {
        label: "Distance from Vancouver",
        value: "Approximately 55 km northwest",
      },
      {
        label: "Distance from Squamish",
        value: "Approximately 25 km",
      },
      {
        label: "Mining Division",
        value: "Not specified in the source",
      },
      {
        label: "MINFILE Number",
        value: "Not provided; verify official records",
      },
      {
        label: "Commodities",
        value: "Cu, Ag, Au, Mo, Bi",
      },
      {
        label: "Deposit Type",
        value: "L04 Porphyry Cu ± Mo ± Au; polymetallic quartz veins",
      },
      {
        label: "Mineral Occurrences",
        value: "Howe Copper, Howe Copper North West (Slippery Lake), HCM 1",
      },
      {
        label: "Porphyry Stock",
        value: "Approximately 500 m diameter",
      },
      {
        label: "Explored Vein Systems",
        value: "At least 11",
      },
      {
        label: "Historical Drilling",
        value: "Approximately 2,532 ft in five vertical holes (1966–1967)",
      },
      {
        label: "Historical Discovery",
        value: "1874",
      },
      {
        label: "Vendor",
        value: "Aurora Gold and Gravels Inc.",
      },
      {
        label: "Contact",
        value: "Micheal Scott Langille",
      },
      {
        label: "Transaction",
        value: "Outright acquisition or staged option; terms negotiable",
      },
      {
        label: "Proposed NSR",
        value: "Potential 2% NSR; subject to negotiation",
      },
    ],
    sections: [
      {
        heading: "Property Overview",
        type: "paragraph",
        content:
          "The Howe Copper Property is a historic copper-silver-gold-molybdenum-bismuth exploration project situated on Mount Donaldson on British Columbia's Sunshine Coast. The property covers approximately 334.29 hectares and encompasses three mineral occurrences: Howe Copper, Howe Copper North West (Slippery Lake), and HCM 1. The project combines two complementary exploration styles: L04 Porphyry Cu ± Mo ± Au mineralization and structurally controlled high-grade polymetallic quartz-vein mineralization. Historical exploration identified a mineralized muscovite-granite porphyry stock approximately 500 metres in diameter and at least 11 vein systems investigated through surface trenches and short underground workings. The property also has potential for collectible quartz crystals and mineral specimens, including bornite, tetrahedrite, and molybdenite.",
      },
      {
        heading: "Location and Access",
        type: "bullet_list",
        content: [
          "Located near the summit of Mount Donaldson on the Sechelt Peninsula, between Clowhom Lake and Sechelt Lake.",
          "Approximately 55 km northwest of Vancouver and approximately 25 km from Squamish, according to the supplied property proposal.",
          "The historic main adit is situated at approximately 1,431 metres elevation.",
          "Helicopter access has historically provided the most practical means of reaching the workings.",
          "Assessment Report 29487 notes that logging-road construction had advanced to within a few kilometres of the historic mine workings.",
          "The property's proximity to the Lower Mainland and Sunshine Coast may provide logistical advantages compared with more remote British Columbia exploration projects.",
        ],
      },
      {
        heading: "Geological Setting",
        type: "paragraph",
        content:
          "The property is predominantly underlain by biotite and hornblende-biotite granite of the Jurassic to Cretaceous Coast Plutonic Complex. These rocks are intruded by a distinctive, sugary-textured, fine- to medium-grained vuggy muscovite granite dated at approximately 83 Ma (Late Cretaceous). Drusy quartz crystals commonly line cavities within the intrusive rock. A potassium-feldspar-rich dyke system cuts the older rocks and is associated with quartz + muscovite + copper + molybdenum + gold + silver mineralization. The principal porphyry-style target is associated with a mineralized muscovite-granite porphyry stock approximately 500 metres in diameter. Historical interpretation suggested that this body could have a pipe-like geometry, although modern exploration is required to test this interpretation. Quartz masses and veins extensively crosscut the intrusive rocks, with at least three principal vein orientations recognized.",
      },
      {
        heading: "Mineralization and Deposit Model",
        type: "bullet_list",
        content: [
          "Principal mineral assemblage: bornite, chalcopyrite, tetrahedrite, chalcocite, and molybdenite.",
          "Secondary copper minerals include cuprite, malachite, and azurite.",
          "Massive bornite and chalcopyrite occur in quartz veins and locally as blebs within vugs of the muscovite granite.",
          "Molybdenite occurs as flakes and locally in spectacular concentrations; tetrahedrite and chalcocite have also been identified.",
          "The official BC MINFILE classification cited in the supplied proposal is L04 Porphyry Cu ± Mo ± Au.",
          "Documented mineralization styles include vein, massive, disseminated, and stockwork mineralization.",
          "Howe Copper North West and HCM 1 provide additional exploration targets beyond the immediate historic main-adit area.",
          "The principal exploration concept is to test whether the high-grade veins represent peripheral or structurally focused expressions of a larger intrusive-hydrothermal Cu-Mo-Au system.",
        ],
      },
      {
        heading: "Historical High-Grade Assay Results",
        type: "table",
        caption:
          "Historical sampling results transcribed from the supplied Howe Copper property acquisition and option proposal. Sample types, intervals, and qualifiers are retained where reported. These historical results are not presented as verified mineral resources or reserves.",
        headers: [
          "Occurrence",
          "Year",
          "Sample / Interval",
          "Cu",
          "Ag (g/t)",
          "Au (g/t)",
          "Mo",
          "Bi",
        ],
        rows: [
          [
            "Howe Copper",
            1965,
            "7 samples over 26.4 m along the main vein in the adit; average vein width approximately 0.84 m",
            "8.26%",
            "99.5",
            "Not reported",
            "0.10%",
            "Not reported",
          ],
          [
            "Howe Copper",
            1983,
            "Main adit sample",
            "15.16%",
            "194.8",
            "Not reported",
            "Not reported",
            "Not reported",
          ],
          [
            "Howe Copper",
            1983,
            "Nearby molybdenite-bearing quartz vein",
            "Not reported",
            "Not reported",
            "Not reported",
            "Approximately 0.13%",
            "Not reported",
          ],
          [
            "Howe Copper",
            2005,
            "Select sample of bornite vein material from the main adit dump",
            ">50%",
            "603",
            "0.98",
            "Not reported",
            "Not reported",
          ],
          [
            "Howe Copper",
            2006,
            "0.5 m chip sample from the adit portal vein",
            "48.7%",
            "931",
            "0.52",
            "Not reported",
            "0.521%",
          ],
          [
            "Howe Copper North West (Slippery Lake)",
            1983,
            "Sample from quartz-muscovite-feldspar veins",
            "56.59%",
            "833.5",
            "Not reported",
            "Not reported",
            "Not reported",
          ],
          [
            "Howe Copper North West (Slippery Lake)",
            1991,
            "Trench sample",
            ">1%",
            ">200",
            "0.70",
            "Not reported",
            "Not reported",
          ],
          [
            "HCM 1",
            2006,
            "0.5 m grab sample, as described in the source",
            "10.7%",
            "25",
            "Not reported",
            "0.064%",
            "Not reported",
          ],
        ],
      },
      {
        heading: "Historical Diamond Drilling",
        type: "paragraph",
        content:
          "Approximately 2,532 feet of diamond drilling in five vertical holes was completed during the 1966–1967 program. The supplied property proposal reports the following copper intersections. Corresponding gold and silver values were not provided in the source. Hole identifiers, interval lengths, and grades are transcribed as reported.",
      },
      {
        heading: "Historical Drill Intersections",
        type: "table",
        caption:
          "Historical 1966–1967 drilling results. These intervals should not be interpreted as current mineral resources or reserves.",
        headers: ["Drill Hole", "Reported Interval (ft)", "Cu (%)"],
        rows: [
          ["DDH 67-1", "98", "Approximately 0.30"],
          ["DDH 67-1", "287", "Approximately 0.12"],
          ["DDH 67-2", "29", "0.55"],
          ["DDH 67-2", "2.5", "3.07"],
          ["DDH 67-2", "2.0", "1.52"],
          ["DDH 67-2", "9.0", "0.30"],
          ["DDH 67-4", "39", "Approximately 0.38"],
        ],
      },
      {
        heading: "Howe Copper North West (Slippery Lake)",
        type: "paragraph",
        content:
          "The Howe Copper North West occurrence is situated approximately 700 metres northwest of the principal Howe Copper occurrence. Historical trenching exposed quartz-muscovite-feldspar veins containing tetrahedrite, chalcopyrite, bornite, and chalcocite. Reported historical samples include 56.59% Cu and 833.5 g/t Ag in 1983, followed by a 1991 trench sample returning >1% Cu, >200 g/t Ag, and 0.70 g/t Au. These results provide evidence of high-grade mineralization beyond the main historic workings.",
      },
      {
        heading: "HCM 1 Occurrence",
        type: "paragraph",
        content:
          "The HCM 1 occurrence is located approximately 300 metres north of Howe Copper and provides an additional exploration target. Its quartz-vein mineralization contains chalcopyrite with minor molybdenite. A 2006 sample described in the supplied proposal as a 0.5-metre grab sample reportedly returned 10.7% Cu, 25 g/t Ag, and 0.064% Mo.",
      },
      {
        heading: "Historical Exploration",
        type: "bullet_list",
        content: [
          "Copper mineralization was discovered in 1874, followed by early underground development and reported shipments of mineralized material during the 1870s.",
          "Historical work includes underground adit development, trenching, stripping, geological mapping, and geochemical sampling.",
          "Geophysical programs included induced-polarization surveys, airborne magnetic and electromagnetic surveys, and ground magnetic and electromagnetic surveys.",
          "Diamond drilling, metallurgical testing, prospecting, and mineral-specimen evaluation were also conducted.",
          "Historical operators listed in the supplied property summary include Pacific Copper Mines, Bralorne Pioneer Mines, Grasset Lake Mines, Athena Mines, and Seatac Resources.",
          "Despite its long exploration history, the property has reportedly received relatively limited modern systematic exploration.",
        ],
      },
      {
        heading: "Geophysical Targeting",
        type: "paragraph",
        content:
          "Historical airborne geophysical work reportedly identified a relationship between known Cu-Au-Ag-Mo mineralization and magnetic-low responses, including areas where magnetic lows coincide with elevated electromagnetic responses. Historical interpretations recommended further field investigation of these anomalies and potential extensions of mineralization along strike. Modern high-resolution magnetic surveys, induced polarization/resistivity, and potentially electromagnetic surveying could help reassess the intrusive and vein systems. The effectiveness of these methods and the significance of the historical anomalies remain to be tested.",
      },
      {
        heading: "Mineral Specimen and Quartz Crystal Potential",
        type: "paragraph",
        content:
          "The vuggy muscovite granite contains drusy quartz crystals, and previous exploration specifically investigated the property for valuable mineral specimens. Assessment Report 29487 documented quartz crystal development within the vuggy granite and quartz masses, including clear to milky material and unusual crystal forms. The supplied proposal also identifies potentially collectible bornite, chalcopyrite, molybdenite, tetrahedrite, chalcocite, malachite, and azurite specimens. Commercial specimen recovery would require appropriate permitting and evaluation. This represents a potential secondary opportunity alongside conventional mineral exploration; no commercial recovery valuation is established by the supplied source.",
      },
      {
        heading: "Exploration Opportunity",
        type: "bullet_list",
        content: [
          "Evaluate the historical L04 Cu-Mo-Au porphyry target.",
          "Test the approximately 500 m diameter mineralized muscovite-granite porphyry stock and its possible geometry.",
          "Map and sample the high-grade Cu-Ag-Au-Mo-Bi quartz-vein systems.",
          "Investigate at least 11 historically explored vein systems and their structural controls.",
          "Reassess the historic adits, surface trenches, and other workings.",
          "Compile historical drill logs and validate the reported copper intersections.",
          "Reinterpret historical magnetic-low and electromagnetic anomalies.",
          "Use modern geological mapping, geochemistry, geophysics, and appropriately designed drilling to test the porphyry and vein targets.",
          "Investigate the spatial relationships between Howe Copper, Howe Copper North West, and HCM 1.",
          "Evaluate the potential for collectible quartz crystals and sulphide specimens subject to permitting and commercial assessment.",
          "Assess access requirements and the potential use of logging-road infrastructure.",
        ],
      },
      {
        heading: "Property Acquisition and Option Terms",
        type: "paragraph",
        content:
          "Aurora Gold and Gravels Inc. is seeking a company capable of advancing the Howe Copper Property through systematic modern exploration and eventual drill testing. The vendors are open to an outright cash and/or share acquisition, a staged option-to-purchase agreement, or another mutually acceptable transaction structure. Under an outright purchase, a buyer could negotiate the acquisition of 100% of the property subject to a retained Net Smelter Return (NSR) royalty. Under an option agreement, a company may earn up to 100% ownership through staged cash payments, company shares, and exploration expenditures. The vendors wish to retain an NSR interest; a potential 2% NSR has been discussed, with final royalty terms and any buyback provisions subject to negotiation. All purchase consideration, exploration commitments, and payment schedules remain negotiable and subject to a definitive agreement.",
      },
      {
        heading: "Vendor Contact",
        type: "bullet_list",
        content: [
          "Contact: Micheal Scott Langille.",
          "Company: Aurora Gold and Gravels Inc.",
          "Location: Bella Coola, British Columbia, Canada.",
          "Email: Not provided in the supplied proposal.",
          "Transaction interest: Outright acquisition, staged option agreement, or another mutually acceptable arrangement.",
        ],
      },
      {
        heading: "Supporting Technical Documentation",
        type: "bullet_list",
        content: [
          "Assessment Report 29487 is referenced in the supplied proposal for historical exploration, access, and quartz-crystal information.",
          "Official BC MINFILE records are referenced for the Howe Copper mineral occurrence and historical assay information.",
          "The source does not provide direct URLs to the assessment report, MINFILE records, claim tenure records, or original assay certificates. These documents should be obtained and verified before publication.",
        ],
      },
    ],
  },
  {
    id: "bc-009",
    type: "project",
    title: "Mike Property - Babine Region, British Columbia",
    summary:
      "The Mike Property is an early-stage copper exploration project covering approximately 36.89 hectares in the Babine region of north-central British Columbia, within the Omineca Mining Division. The property contains the documented Mike mineral occurrence (MINFILE 093N 232), classified as an L03 Alkalic Porphyry Cu-Au target. Mineralization occurs within diorite breccia fragments enclosed in a monzonitic intrusive body associated with multiple phases of the Hogem batholith. Chalcopyrite and bornite are the principal documented copper minerals. Regional exploration on the nearby Majazz property identified copper-molybdenum soil geochemical anomalism, including a reported 800 × 400 metre anomalous zone in its southwestern portion. The property offers a compact exploration opportunity focused on evaluating whether the known mineralized intrusive breccia represents a localized occurrence or part of a larger porphyry copper-gold system.",
    region: "British Columbia, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793096459/Babine_Region_jpsblx.jpg",
    coordinates: [55.15, -125.15],
    isForSale: true,
    author: "Aurora Gold and Gravels Inc.",
    tags: [
      "Copper",
      "Gold",
      "Porphyry",
      "Alkalic Porphyry",
      "Intrusive Breccia",
      "Chalcopyrite",
      "Bornite",
      "British Columbia",
      "Mineral Exploration",
      "For Sale",
    ],
    quickFacts: [
      {
        label: "Property",
        value: "Mike Property",
      },
      {
        label: "Property Area",
        value: "36.89 hectares",
      },
      {
        label: "Location",
        value: "Babine region, north-central British Columbia",
      },
      {
        label: "Mining Division",
        value: "Omineca",
      },
      {
        label: "MINFILE Number",
        value: "093N 232",
      },
      {
        label: "Commodities",
        value: "Copper (Cu); gold is a secondary exploration target",
      },
      {
        label: "Deposit Type",
        value: "L03 – Alkalic Porphyry Cu-Au",
      },
      {
        label: "Host Intrusive Rocks",
        value: "Monzonite and diorite breccia",
      },
      {
        label: "Geological Setting",
        value: "Hogem batholith; Intermontane tectonic belt",
      },
      {
        label: "Principal Copper Minerals",
        value: "Chalcopyrite and bornite",
      },
      {
        label: "Discovery Year",
        value: "1999",
      },
      {
        label: "Discovery",
        value: "Lorne and Chris Warren",
      },
      {
        label: "Access",
        value: "T-Road resource-road corridor",
      },
      {
        label: "Nearby Regional Target",
        value: "Majazz property Cu-Mo soil anomaly, approximately 800 × 400 m",
      },
      {
        label: "Owner / Vendor",
        value: "Aurora Gold and Gravels Inc. (proposal contact)",
      },
      {
        label: "Contact",
        value: "Micheal Scott Langille",
      },
      {
        label: "Transaction",
        value: "Outright acquisition or staged option; terms negotiable",
      },
      {
        label: "Proposed NSR",
        value: "Potential 2% NSR, subject to negotiation",
      },
    ],
    sections: [
      {
        heading: "Property Overview",
        type: "paragraph",
        content:
          "The Mike Property is an early-stage copper exploration project situated in the Babine region of north-central British Columbia, within the Omineca Mining Division. Covering approximately 36.89 hectares, the property contains the documented Mike mineral occurrence (MINFILE 093N 232). The showing is associated with a monzonite-to-diorite brecciated intrusive body containing chalcopyrite and bornite mineralization. The occurrence is classified as an L03 Alkalic Porphyry Cu-Au deposit type. Its geological setting, characterized by intrusive brecciation, copper sulphides, and multiple phases of the Hogem batholith, provides a geological basis for additional porphyry-style exploration.",
      },
      {
        heading: "Location and Regional Setting",
        type: "bullet_list",
        content: [
          "Located in the Babine region of north-central British Columbia, within the Omineca Mining Division.",
          "The occurrence is described as being approximately 22.7 kilometres along the T-Road, where a rock pit on the north side of the road exposes the mineralized intrusive body.",
          "Situated within the Intermontane tectonic belt, near the geological boundary between rocks assigned to the Quesnel and Cache Creek terranes.",
          "The known showing is associated with a pre-existing rock pit along an established resource-road corridor.",
          "The location may offer practical access advantages for an early-stage exploration project compared with a remote backcountry occurrence.",
        ],
      },
      {
        type: "SimpleImage",
        image:"https://res.cloudinary.com/dfytfu2jq/image/upload/v1793096561/Babine_Region_map.jpg_xyx1pg.png",
      },
      {
        heading: "Geological Setting",
        type: "paragraph",
        content:
          "The region surrounding the Mike occurrence is underlain by two phases of the Hogem batholith, which intruded Upper Triassic sedimentary rocks of the Inzana Lake Formation of the Takla Group. One intrusive phase consists of Late Triassic to Early Jurassic gabbroic-to-dioritic rocks, while a second phase consists of Early Jurassic quartz monzonitic-to-monzogranitic intrusive rocks. The known showing occurs where a rock pit exposes a monzonite-to-diorite brecciated intrusive body. Mineralization occurs within fragments of diorite breccia contained within the monzonitic body. This relationship between different intrusive phases, brecciation, and copper sulphides provides the principal geological target for continued exploration.",
      },
      {
        heading: "Deposit Type and Exploration Model",
        type: "bullet_list",
        content: [
          "Official deposit classification stated in the supplied property description: L03 – Alkalic Porphyry Cu-Au.",
          "The geological association at Mike comprises monzonite, diorite, intrusive brecciation, chalcopyrite, and bornite.",
          "Porphyry-style mineralization may occur as disseminations, fractures, veinlets, and breccia-hosted sulphides.",
          "The main exploration objective is to determine whether the exposed mineralized breccia represents a small isolated occurrence or the surface expression of a larger mineralized intrusive-hydrothermal system.",
          "Although copper is the principal documented commodity, future analytical work should include gold and a broader porphyry pathfinder suite in line with the assigned Cu-Au deposit model.",
        ],
      },
      {
        heading: "Known Mineralization",
        type: "paragraph",
        content:
          "The Mike showing is exposed within a rock pit on the north side of the T-Road. The pit exposes a monzonite-to-diorite brecciated intrusive body, with copper mineralization consisting principally of chalcopyrite and bornite. The sulphides occur within diorite breccia fragments enclosed by the monzonite body. Several additional small subcrop exposures are reportedly scattered across the bottom of the rock pit. The supplied MINFILE information does not provide assay values for the original Mike discovery. Consequently, the documented mineralization establishes a geological exploration target but does not, by itself, establish economic grade or tonnage.",
      },
      {
        heading: "Discovery and Historical Exploration",
        type: "bullet_list",
        content: [
          "The Mike showing was discovered in 1999 by Lorne and Chris Warren while prospecting in the area.",
          "The known showing appears to have received comparatively limited direct systematic exploration since its discovery.",
          "Regional exploration on the nearby Majazz property provides additional geological and geochemical context.",
          "In 2015, Pacific Empire Minerals Corporation conducted exploration on the Majazz property.",
          "The 2015 program collected 351 soil samples at approximately 100-metre intervals along lines spaced approximately 200 metres apart.",
          "Soil samples were collected from the B horizon using a soil auger.",
          "One rock sample was collected from an outcrop exhibiting saussurite alteration and chalcopyrite mineralization.",
          "The regional work documents additional hydrothermal alteration and copper mineralization in the surrounding exploration area, but it should not be interpreted as direct assay evidence for the Mike showing.",
        ],
      },
      {
        heading: "Regional Soil Geochemistry",
        type: "paragraph",
        content:
          "Follow-up exploration during 2016 included a soil-geochemical program consisting of approximately 35 soil samples followed by XRF analysis. The supplied property description reports that the program confirmed copper and molybdenum in soils in the southwestern portion of the nearby Majazz property. The anomalous zone was reported to measure approximately 800 metres × 400 metres. This regional Cu-Mo geochemical anomaly provides exploration context for the Mike Property, but it is located on the nearby Majazz property and must not be represented as a confirmed geochemical anomaly within the 36.89-hectare Mike tenure.",
      },
      {
        heading: "Breccia-Hosted Copper Target",
        type: "paragraph",
        content:
          "The most compelling geological feature at Mike is the association between copper mineralization and intrusive brecciation. Breccias can provide important fluid pathways within porphyry systems, particularly where multiple intrusive phases interact with faults, fractures, and hydrothermal fluids. At Mike, chalcopyrite and bornite occur within diorite breccia fragments enclosed by a monzonitic intrusive body. Further mapping, sampling, and geophysical work would be required to establish the extent, continuity, and significance of the mineralized breccia.",
      },
      {
        heading: "Porphyry Exploration Potential",
        type: "bullet_list",
        content: [
          "Hogem batholith intrusive rocks.",
          "Multiple intrusive phases.",
          "Monzonitic and dioritic rocks.",
          "Mineralized intrusive brecciation.",
          "Documented chalcopyrite and bornite.",
          "Multiple small subcrop exposures within the historic rock pit.",
          "Established T-Road access to the known occurrence.",
          "Nearby saussurite alteration and chalcopyrite mineralization.",
          "Historical regional soil geochemistry on the Majazz property.",
          "Reported regional copper-molybdenum soil anomalism, including an approximately 800 × 400 metre zone on Majazz.",
          "Comparatively limited documented modern systematic exploration directly on the Mike showing.",
          "Potential to apply modern porphyry exploration methods to test the extent of the known mineralized intrusive target.",
        ],
      },
      {
        heading: "Exploration Opportunity",
        type: "paragraph",
        content:
          "The 36.89-hectare Mike Property provides a compact exploration opportunity centered on a documented alkalic porphyry Cu-Au occurrence. Its attraction is the ability to focus exploration on a known chalcopyrite-bornite-bearing intrusive breccia within the Hogem batholith geological environment. Initial work could include compilation of historical information, geological mapping, systematic rock and soil sampling, multi-element geochemical analysis, and appropriate geophysical surveys. Follow-up drilling should be designed only after the target's geometry, alteration, mineralization, and surface geochemical or geophysical responses have been assessed. The supplied information does not establish a mineral resource, reserve, economic grade, or defined drill target.",
      },
      {
        heading: "Acquisition and Option Terms",
        type: "paragraph",
        content:
          "Aurora Gold and Gravels Inc. is seeking a company capable of advancing the Mike Property through systematic exploration and eventual drill testing. The vendors are open to an outright cash and/or share acquisition, a staged option-to-purchase agreement, or another mutually acceptable transaction structure, provided that the vendors retain a Net Smelter Return (NSR) interest. An outright purchase could involve a negotiated cash and/or share payment for 100% acquisition, subject to a retained NSR royalty. Under an option agreement, a company may earn up to 100% ownership through staged cash payments, company shares, and exploration expenditures. A potential 2% NSR has been discussed, with the final royalty and any buyback provisions subject to negotiation. All purchase consideration, exploration commitments, payment schedules, and other commercial terms remain negotiable and subject to execution of a definitive agreement.",
      },
      {
        heading: "Vendor Contact",
        type: "bullet_list",
        content: [
          "Contact: Micheal Scott Langille.",
          "Company: Aurora Gold and Gravels Inc.",
          "Location: Bella Coola, British Columbia, Canada.",
          "Email and telephone: Not provided in the supplied property description.",
          "Transaction interest: Outright acquisition, staged option agreement, or another mutually acceptable arrangement.",
        ],
      },
      {
        heading: "Supporting Documentation",
        type: "bullet_list",
        content: [
          "BC MINFILE occurrence 093N 232 is identified as the documented Mike mineral occurrence.",
          "The supplied property description references regional exploration on the nearby Majazz property, including 2015 soil and rock sampling and a 2016 soil-geochemical program.",
          "Direct URLs to the official MINFILE record, assessment reports, geochemical maps, original assay certificates, and current tenure records were not supplied.",
          "Obtain the original technical records and verify current tenure boundaries, ownership, and access before relying on the information for an acquisition decision.",
        ],
      },
    ],
  },
  {
    id: "bc-010",
    type: "project",
    title: "Excelda / Thunderbird Property - British Columbia",
    summary:
      "A 535.27-hectare polymetallic Ag-Au-Pb-Zn-Cu acquisition opportunity in the Golden Mining Division (East Kootenays). Encompasses multiple historic high-grade prospects (Excelda, Kootenay Queen, High Eagle) hosted in Proterozoic Purcell and Windermere carbonate-clastic strata with historical assays up to 100 g/t Au, 2,571 g/t Ag, and 22.7% Pb.",
    region: "British Columbia, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793098125/east_kootenays_bc_cv9hzs.jpg",
    coordinates: [50.4833, -116.3833], // TODO: confirm exact coordinates (approx. 1 km SW of Sultana Peak / Delphine Creek area, Golden Mining Division)
    isForSale: true,
    author:
      "Micheal Scott Langille (VP Exploration, Aurora Gold and Gravels Inc.)",
    quickFacts: [
      { label: "Property", value: "Excelda / Thunderbird" },
      { label: "Mining Division", value: "Golden" },
      { label: "Area", value: "535.27 Hectares" },
      { label: "Primary Commodities", value: "Ag, Au, Pb, Zn, Cu" },
      {
        label: "Deposit Type",
        value: "I05 – Polymetallic Veins Ag-Pb-Zn ± Au",
      },
      {
        label: "Status",
        value: "Past Producer / Advanced Exploration Prospects",
      },
      {
        label: "Key Occurrences",
        value: "Excelda, Kootenay Queen, High Eagle / Washburn",
      },
      { label: "Owner / Vendor", value: "Aurora Gold and Gravels Inc." },
    ],
    tags: [
      "Silver",
      "Gold",
      "Lead",
      "Zinc",
      "Copper",
      "Polymetallic Veins",
      "East Kootenays",
      "Purcell Supergroup",
      "For Sale",
      "Option Available",
    ],
    sections: [
      {
        heading: "Property Overview & Regional Setting",
        type: "paragraph",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793098209/East_KootenaysMap_mjajw2.png",
        imageCaption:
          "Regional setting and project location map in the East Kootenays, BC.",
        content:
          "The Excelda / Thunderbird Property is a polymetallic precious- and base-metal exploration project situated in the East Kootenay region of southeastern British Columbia, within the Golden Mining Division. Covering approximately 535.27 hectares, the consolidated land package encompasses a significant cluster of historic mineral occurrences, including the Excelda, Kootenay Queen, and High Eagle prospects. The property lies within the Omineca tectonic belt and is underlain by ancestral North American sedimentary strata. The principal Excelda occurrence sits at an elevation of ~2,591 metres, approximately 1 kilometre southwest of Sultana Peak.",
      },
      {
        heading: "Key Project Highlights",
        type: "bullet_list",
        content: [
          "Substantial 535.27-hectare contiguous land position providing district-scale exploration upside beyond historic underground workings.",
          "High-grade polymetallic exposure across Silver (Ag), Gold (Au), Lead (Pb), Zinc (Zn), and Copper (Cu).",
          "Exceptional historical sampling at Excelda returning 100 g/t Au, 2,571 g/t Ag, 22.7% Pb, 1.9% Zn, and 1.0% Cu across a 5-cm massive sulphide vein.",
          "Documented silver-rich galena (1,090 g/t Ag, 64.6% Pb) and argentiferous tetrahedrite (9–10% Ag) at Kootenay Queen.",
          "Gold-copper showing at High Eagle returning historic grab assays of up to 7 g/t Au in a 3-metre-wide quartz vein structure.",
          "Extensive historical underground infrastructure in place, including adits, trenches, and shaft developments facilitating direct structural evaluation.",
          "Opportunity to evaluate whether isolated high-grade veins connect into major regional structural shear corridors and multi-vein systems.",
        ],
      },
      {
        heading: "Geological & Structural Architecture",
        type: "paragraph",
        content:
          "The project is underlain by Proterozoic clastic sedimentary rocks of the Purcell and Windermere supergroups, alongside Lower Paleozoic Beaverfoot and Mount Forster formations. Purcell stratigraphy includes the Aldridge, Creston, Kitchener, Dutch Creek, and Mount Nelson formations. Within the property bounds, Kitchener and Dutch Creek strata have been subdivided into the Van Creek and Gateway formations. The Mount Nelson Formation features multiple distinct carbonate and quartzite units (lower quartzite through upper dolomite). Regionally, rocks have undergone regional metamorphism to greenschist facies and complex folding, with upper Dutch Creek and lower Mount Nelson units thrust over Horsethief Creek, Beaverfoot, and Mount Forster formations. Mineralization is strongly localized along tight quartz-filled fracture networks, secondary faulting, and lithological contacts with reactive dolomites.",
      },
      {
        heading: "Deposit Model: I05 Polymetallic Veins Ag-Pb-Zn ± Au",
        type: "paragraph",
        content:
          "The target occurrences conform to the BC MINFILE I05 deposit model: structurally controlled epigenetic hydrothermal veins carrying silver, lead, zinc, gold, and copper. The dominant hypogene sulphide assemblage includes galena, sphalerite, argentiferous tetrahedrite, chalcopyrite, pyrite, and chalcocite, with surface copper carbonates (malachite and azurite). Tetrahedrite is the primary driver of the system's ultra-high silver tenor.",
      },
      {
        heading: "Significant Historical Assay & Sampling Results",
        type: "table",
        caption:
          "Historical high-grade sampling across principal prospects. Note: Narrow vein chip and mineral-specific analyses reflect local tenor rather than representative bulk mining widths.",
        headers: [
          "Prospect / Target",
          "Sample / Structure Type",
          "Au",
          "Ag",
          "Pb",
          "Zn",
          "Cu",
        ],
        rows: [
          [
            "Excelda",
            "5-cm massive sulphide chip",
            "100 g/t",
            "2,571 g/t",
            "22.7%",
            "1.9%",
            "1.0%",
          ],
          [
            "Kootenay Queen",
            "Pure galena separate",
            "—",
            "1,090 g/t",
            "64.6%",
            "—",
            "—",
          ],
          [
            "Kootenay Queen",
            "Tetrahedrite mineral analysis",
            "—",
            "90,000–100,000 g/t (9–10%)",
            "—",
            "—",
            "—",
          ],
          [
            "High Eagle / Washburn",
            "Quartz vein grab sample",
            "7.0 g/t",
            "—",
            "—",
            "—",
            "Cu-bearing",
          ],
        ],
      },
      {
        heading: "Target Prospects & Historical Workings",
        type: "bullet_list",
        content: [
          "Excelda Prospect: Hosted within dolomitic limestone, quartzite, and argillite of the lower Mount Nelson dolomite. Cut by southeast-striking, northeast-dipping reverse faults and tight fracture systems filled with quartz-galena-sphalerite-tetrahedrite-pyrite. Explored historically via adits and surface trenches.",
          "Kootenay Queen Prospect: Situated in a cirque on the south side of Delphine Creek (~1,980 m elevation). Features a 43-metre-long adit driven along an approximately 30-centimetre-wide quartz-galena-tetrahedrite-sphalerite vein hosted in upper Mount Nelson dolomite beneath the Windermere unconformity.",
          "High Eagle / Washburn Prospect: Centered on an approximately 3-metre-wide quartz vein with pyrite, minor chalcocite, malachite, and azurite at the contact of orange-weathering dolomite and Gateway Formation argillite. Developed via a 20-metre adit and a 5-metre shaft.",
        ],
      },
      {
        heading: "Commercial Terms & Acquisition Framework",
        type: "paragraph",
        content:
          "Aurora Gold and Gravels Inc. is offering the 535.27-hectare Excelda / Thunderbird Property for outright purchase or option/earn-in. The vendors are flexible on deal structure to accommodate an exploration group committed to systematically evaluating and drill-testing the system. Proposed structures include: (1) Outright 100% Acquisition via cash and/or equity consideration subject to a retained 2% NSR royalty; or (2) Staged Option Agreement to earn 100% interest through milestone-based cash payments, share issuances, and exploration commitments. Royalty terms and buyback provisions remain negotiable. Inquiries should be directed to Micheal Scott Langille, VP Exploration (Bella Coola, BC).",
      },
    ],
  },
  {
    id: "bc-011",
    type: "project",
    title: "HB / Garnet Property - British Columbia",
    summary:
      "A 232.42-hectare past-producing zinc-lead-silver polymetallic property in the historic Salmo-Sheep Creek mining district (Nelson Mining Division). Encompasses the past-producing HB underground mine and Garnet open pit hosted in Lower Cambrian Reeves Member carbonate rocks[cite: 2, 3, 5], with over 6.65 million tonnes of historical production[cite: 3, 7] and 2026 selective surface sampling returning up to 3,413 g/t Ag and 10.16% Pb[cite: 6, 7].",
    region: "British Columbia, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793100479/hb0_q4m5gh.png",
    coordinates: [49.1158, -117.2067], // Exact coordinates from Crown Grant Map center: 49°06'57" N, 117°12'24" W
    isForSale: true,
    author: "Adamson Geomatics", //
    quickFacts: [
      { label: "Property", value: "HB / Garnet Mine" }, //[cite: 2]
      { label: "Tenure Number", value: "1109085" }, //[cite: 2]
      {
        label: "Mining District",
        value: "Salmo-Sheep Creek (Nelson Mining Division)",
      }, //[cite: 2]
      { label: "Area", value: "232.42 Hectares" }, //[cite: 2]
      { label: "Primary Commodities", value: "Zn, Pb, Ag, Cd, Cu, Au" }, //[cite: 2, 3]
      {
        label: "Deposit Type",
        value: "Carbonate-Hosted / Kootenay Arc Zn-Pb (Manto / Replacement)",
      }, //[cite: 2, 5]
      { label: "Status", value: "Past Producer / Advanced Exploration" }, //[cite: 2]
      { label: "Historical Production", value: "6,656,101 tonnes (1912–1978)" }, //
      { label: "Owner / Vendor", value: "Aurora Gold and Gravels Inc." }, //[cite: 2]
    ],
    tags: [
      "Zinc",
      "Lead",
      "Silver",
      "Cadmium",
      "Copper",
      "Gold",
      "Past Producer",
      "Carbonate-Hosted Zn-Pb",
      "Salmo-Sheep Creek",
      "Kootenay Arc",
      "For Sale",
      "Option Available",
    ],
    sections: [
      {
        heading: "Property Overview & Location",
        type: "paragraph",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793100479/HB1_piuvpd.png",
        imageCaption:
          "HB/Garnet Mineral Claim (Tenure 1109085) and Crown Grant Map (MTO/MTA overlay)[cite: 2].",
        content:
          "The HB/Garnet Property is a past-producing zinc-lead-silver polymetallic project located approximately 8 km southeast of Salmo, British Columbia, within the historic Salmo-Sheep Creek mining district[cite: 2]. Covering approximately 232.42 hectares under mineral tenure 1109085, the property encompasses the historic HB Mine and Garnet mineralized trend[cite: 2]. The project benefits from excellent infrastructure, accessed from Salmo via Airport Road, Sheep Creek Road, and the Woodchuck Forest Service Road, with nearby power, local workforce, and essential services[cite: 2].",
      },
      {
        heading: "Project Highlights",
        type: "bullet_list",
        content: [
          "Past-producing polymetallic mine property covering 232.42 hectares in the prolific Salmo-Sheep Creek mining camp[cite: 2].",
          "Substantial documented historical production of ~6,656,101 tonnes of ore mined across 29 operating years between 1912 and 1978[cite: 3].",
          "Extensive cumulative metal recoveries: 260.43M kg Zn, 49.51M kg Pb, 29.43M g Ag, 2.02M kg Cd, 105,412 kg Cu, and 6,159 g Au[cite: 3].",
          "Includes both deep underground workings (HB Mine) and open-pit development (Garnet orebody)[cite: 3, 5].",
          "High-grade modern 2026 rock sampling yielding up to 10.16% Pb, 3,413 g/t Ag, 0.70% Cu, and 1.07% Sb (Sample HB3)[cite: 6, 7].",
          "Stratabound and structural carbonate-hosted mineralization with pencil-like ore shoots extending up to 900 metres down plunge[cite: 5].",
          "Turnkey road access 8 km from Salmo with intact logging and forestry road infrastructure across the claim[cite: 2, 7].",
        ],
      },
      {
        heading: "Historical Production Summary (1912–1978)",
        type: "table",
        caption:
          "Reported recovered historical metal output from the HB Mine across 29 years of active production (approx. 6,656,101 tonnes mined)[cite: 3]. Figures are presented for historical context and are not treated as current NI 43-101 resources[cite: 3].",
        headers: [
          "Commodity",
          "Recovered Metal",
          "Imperial / Equivalent Units",
        ],
        rows: [
          ["Zinc (Zn)", "260,430,000 kg", "260.43 million kg (~574.15M lbs)"], //[cite: 3]
          ["Lead (Pb)", "49,510,000 kg", "49.51 million kg (~109.15M lbs)"], //[cite: 3]
          ["Silver (Ag)", "29,430,000 g", "29.43 million g (~946,200 oz)"], //[cite: 3]
          ["Cadmium (Cd)", "2,020,000 kg", "2.02 million kg (~4.45M lbs)"], //[cite: 3]
          ["Copper (Cu)", "105,412 kg", "105.41 tonnes (~232,400 lbs)"], //[cite: 3]
          ["Gold (Au)", "6,159 g", "6.16 kg (~198 oz)"], //[cite: 3]
        ],
      },
      {
        heading: "Historical Mine Operations & Infrastructure",
        type: "paragraph",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793100479/hb0_q4m5gh.png",
        imageCaption:
          "Historical surface works and mill plant facility at the HB Mine site[cite: 3].",
        content:
          "The HB Mine was developed as a substantial multi-level underground operation, while the nearby Garnet orebody, situated southwest of the main HB underground workings, was exploited from surface via an open pit[cite: 3, 5]. Mining ceased in 1978 with historical measured and indicated reserves documented at closure[cite: 3]. Extant access routes and historic bench/adit positions offer direct entry points for modern structural evaluation and geotechnical appraisal[cite: 2, 7].",
      },
      {
        heading: "Geological & Structural Architecture",
        type: "paragraph",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793100480/hb2_dht9xy.png",
        imageCaption:
          "Bedrock geology map showing the Reeves Member carbonate belt west of the Active Formation thrust fault[cite: 4, 5].",
        content:
          "The HB/Garnet Property is predominantly underlain by carbonate strata of the Lower Cambrian Laib Formation (Reeves Member), comprising limestone with widespread, variable dolomitization[cite: 3]. The mineralized sequence sits immediately west of a major regional thrust fault that juxtaposes the Laib Formation against Lower to Middle Ordovician Active Formation argillites[cite: 5]. Severe polyphase deformation has produced tight folding, shearing, brecciation, and structural thickening[cite: 5]. Key hydrothermal alteration assemblages associated with high-grade mineralization include strong dolomitization, silicification, and pervasive talc-tremolite development, which serve as crucial vectors for systematic exploration[cite: 5].",
      },
      {
        heading: "Deposit Mineralization Styles & Zonation",
        type: "bullet_list",
        content: [
          "HB Steep Pencil Shoots: Primary hypogene mineralization consists of sphalerite, galena, pyrite, and pyrrhotite with silver, cadmium, copper, antimony, and local gold[cite: 5]. Three steeply dipping, subparallel zones plunge continuously for roughly 900 metres, with the largest historical shoot reaching 140 m vertical height and 30 m maximum width[cite: 5].",
          "HB Cross-Cutting Breccia Zones: Flatter-lying stratabound breccia layers ranging from 3 to 5 metres thick (locally up to 12 metres)[cite: 5]. The richest mineralized shoots developed precisely at the intersections of steeply dipping shear zones with these low-angle breccia horizons[cite: 5].",
          "Garnet Open-Pit Zone: Located southwest of the HB portals, featuring fine-grained sphalerite, pyrite, and minor galena disseminated and banded within dolomite[cite: 5]. The primary Garnet zone is ~15 metres wide, outcropping between 1,050 and 1,160 metres elevation, roughly 50 metres west of the Garnet Fault[cite: 5].",
          "Lucky Boy Showing: Located near the base of the Reeves Member, hosting disseminated, banded, and massive sphalerite lenses across intervals of 0.3 to 5.0 metres (historical core intercept: 4.7% Zn over 0.5 m with Pb, Ag, and Cd)[cite: 5, 6].",
        ],
      },
      {
        heading: "2026 Surface Exploration Assays",
        type: "table",
        caption:
          "Selective surface rock grab samples collected during the 2026 exploration program[cite: 6, 7]. Rock samples represent localized high-grade tenor and do not define average deposit width[cite: 7].",
        headers: [
          "Sample ID",
          "Pb (%)",
          "Ag (g/t)",
          "Cu (%)",
          "Zn (%)",
          "Sb (%)",
          "Cd (ppm)",
          "Te (ppm)",
          "Key Notes",
        ],
        rows: [
          [
            "HB3",
            "10.16%",
            "3,413 g/t",
            "0.70%",
            "0.45%",
            "1.07%",
            "84.9",
            "14.2",
            "Also returned 602 ppm As; ultra-high silver/lead tenor",
          ],
          [
            "HB1",
            "0.26%",
            "2.24 g/t",
            "—",
            "0.67%",
            "—",
            "24.6",
            "—",
            "Returned 23.4% S; massive sulphide indicator[cite: 6]",
          ],
          [
            "HB2",
            "0.027%",
            "150 g/t",
            "0.0079%",
            "0.0585%",
            "—",
            "—",
            "85.9",
            "Significant tellurium and silver enrichment[cite: 6]",
          ],
        ],
      },
      {
        heading: "Selective Mineralized Specimen",
        type: "paragraph",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793100480/hb3_aw3gpl.png",
        imageCaption:
          "Polymetallic sulphide rock specimen showing galena, sphalerite, and secondary oxidation[cite: 6].",
        content:
          "Recent geochemical verification highlights high-grade polymetallic mineralization outcropping at surface[cite: 6]. In particular, sample HB3 demonstrated strong precious-metal concentration (3,413 g/t Ag) alongside massive base-metal enrichment (10.16% Pb, 0.70% Cu, 0.45% Zn, 1.07% Sb) and trace tellurium/arsenic, confirming an active epithermal-to-replacement precious-metal overprint within the broader carbonate system[cite: 6].",
      },
      {
        heading: "Commercial Acquisition & Option Terms",
        type: "paragraph",
        content:
          "Aurora Gold and Gravels Inc. is making the 232.42-hectare HB/Garnet Property available for acquisition or staged farm-in/option[cite: 2]. The vendors are seeking an exploration team with the capability to execute modern geophysical surveys, 3D structural modeling of the historic workings, and drill testing. Deal structures available include: (1) Outright Purchase for cash and/or equity consideration subject to a retained Net Smelter Return royalty; or (2) Staged Option-to-Purchase earning up to 100% through milestone cash payments, share issuances, and funded exploration expenditures. The vendors propose a 2.0% NSR royalty with standard buyback options subject to mutual agreement. Contact: chris@miningpropertymaps.com, Aurora Gold and Gravels Inc., Bella Coola, BC.",
      },
    ],
  },
  {
    id: "bc-012", // TODO: verify ID sequence
    type: "project",
    title: "Red GT Property - British Columbia",
    summary:
      "An 18.17-hectare early-stage high-grade polymetallic exploration project in the Golden Triangle (Skeena Mining Division)[cite: 8]. Features the historic Red 12/16 occurrence hosted in Jurassic Hazelton Group volcanics, with historic grab sampling returning up to 1,024.7 g/t Ag, 9.68% Zn, 3.3% Pb, and exceptionally high (>1%) Tungsten and Cadmium[cite: 8, 10, 11].",
    region: "British Columbia, Canada",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/f/f3/Canadian_Coast_Range.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
    coordinates: [55.8, -129.906592], // TODO: confirm exact coordinates (approx. 19 km SE of Stewart / 4 km E of Treble Mountain)[cite: 9]
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    quickFacts: [
      { label: "Property", value: "Red GT (Red 12/16)" },
      { label: "MINFILE Number", value: "103P 310" },
      { label: "Mining Division", value: "Skeena" },
      { label: "Area", value: "18.17 Hectares" },
      { label: "Primary Commodities", value: "Ag, Zn, Pb, Cu, W, Sb, Cd" },
      {
        label: "Deposit Type",
        value: "I05 - Polymetallic Veins Ag-Pb-Zn ± Au",
      },
      { label: "Status", value: "Showing / Early-Stage Exploration" },
      {
        label: "Location",
        value: "Golden Triangle (~19 km SE of Stewart, BC)",
      },
    ],
    tags: [
      "Silver",
      "Zinc",
      "Lead",
      "Tungsten",
      "Cadmium",
      "Polymetallic Veins",
      "Golden Triangle",
      "Hazelton Group",
      "For Sale",
      "Option Available",
    ],
    sections: [
      {
        heading: "Property Overview & Regional Setting",
        type: "paragraph",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793108961/Red_GT_Property_Mineral_Property_Acquisition_-_Option_Proposal_fi6pxt.png",
        imageCaption:
          "Red GT property location map near the Burniston Range[cite: 8].",
        content:
          "The Red GT Property is an early-stage high-grade polymetallic exploration project located in the Golden Triangle region of northwestern British Columbia, within the Skeena Mining Division[cite: 8]. Covering approximately 18.17 hectares, the property is situated within the Intermontane tectonic belt and Stikine terrane, approximately 4 km east of Treble Mountain and 19 km southeast of the principal mining service community of Stewart[cite: 8, 9]. Its location at the southern limits of the Cambria Icefield provides a compact, focused target within one of British Columbia's most active and internationally recognized mineral exploration districts[cite: 9].",
      },
      {
        heading: "Project Highlights",
        type: "bullet_list",
        content: [
          "Compact 18.17-hectare land package in the prolific Golden Triangle region[cite: 8, 13].",
          "Hosts the historic Red 12/16 polymetallic mineral occurrence (MINFILE 103P 310)[cite: 8, 11].",
          "Exceptional historic grab sample (ERK-731) returning 1,024.7 g/t Ag (approx. 32.9 oz/t), 9.68% Zn, and 3.3% Pb[cite: 11, 12].",
          "Unusual and highly anomalous multi-element geochemical signature including >1.00% Tungsten (W) and >1.00% Cadmium (Cd) which exceeded original laboratory analytical limits[cite: 11, 12].",
          "Mineralization occurs within quartz-carbonate stockworks up to 5 metres wide hosted in Jurassic volcanic rocks[cite: 10, 13].",
          "Limited documented modern systematic exploration, presenting an excellent opportunity for comprehensive geological mapping and geophysics[cite: 13].",
        ],
      },
      {
        heading: "Geological Setting",
        type: "paragraph",
        content:
          "The Red GT occurrence is predominantly hosted by Jurassic Hazelton Group volcanic rocks, specifically maroon andesitic volcanics[cite: 10]. These host rocks are cut by numerous quartz-carbonate veins and stockwork zones up to 5 metres wide exhibiting local carbonate alteration[cite: 10]. To the north, hornfelsed augite porphyry basalt contains 1-4% fine-grained pyrrhotite[cite: 10]. To the east, the volcanic and argillite sequence is intruded by medium-grained granodiorite dykes striking approximately 320 degrees, accompanied by narrow carbonate veinlets[cite: 10]. This combination of intrusive dykes, hornfelsing, carbonate alteration, and stockworking provides a highly favourable environment for polymetallic deposition[cite: 10].",
      },
      {
        heading: "Mineralization & Deposit Model",
        type: "paragraph",
        content:
          "Mineralization conforms to the I05 Polymetallic Veins (Ag-Pb-Zn ± Au) deposit model[cite: 11]. It consists of a broad polymetallic sulphide assemblage including galena, sphalerite, pyrite, and chalcopyrite, with tetrahedrite reported in trace amounts[cite: 11]. Sulphides are primarily concentrated within quartz-carbonate stockworks and structurally controlled zones[cite: 8, 11]. The presence of tetrahedrite provides a mineralogical association for the antimony-bearing mineralization[cite: 12]. The strongly anomalous tungsten, antimony, and cadmium values provide unique exploration vectors requiring comprehensive multi-element analytical work in future programs[cite: 11].",
      },
      {
        heading: "Historical High-Grade Assays (1994 Teuton Resources)",
        type: "table",
        caption:
          "Historical grab sample (ERK-731) results from a 2-3 metre wide carbonate-altered zone containing 2-15 cm wide sulphide stringers[cite: 11]. Note: Tungsten and Cadmium exceeded laboratory detection limits[cite: 11, 12].",
        headers: [
          "Sample ID",
          "Ag (g/t)",
          "Zn (%)",
          "Pb (%)",
          "Cu (%)",
          "W (%)",
          "Cd (%)",
          "Sb (%)",
        ],
        rows: [
          [
            "ERK-731",
            "1,024.7",
            "9.68",
            "3.3",
            "0.12",
            ">1.00",
            ">1.00",
            "0.19",
          ],
        ],
      },
      {
        heading: "Acquisition & Option Terms",
        type: "paragraph",
        content:
          "The Red GT Property is offered for outright purchase or through a staged option agreement. Aurora Gold and Gravels Inc. is seeking a partner to advance the project through systematic modern exploration and drill testing. An outright 100% acquisition can be negotiated via cash and/or share payments, subject to a retained Net Smelter Return (NSR) royalty. Alternatively, a company may earn up to 100% ownership via an option agreement combining staged cash payments, share issuances, and funded exploration expenditures. A proposed structure includes a 2% NSR royalty, with all purchase prices, commitments, and buyback provisions open to negotiation.",
      },
    ],
  },
  {
    id: "bc-014",
    type: "project",
    title: "BJ Property - British Columbia",
    summary:
      "A compact 20.59-hectare early-stage silver-lead-zinc-copper polymetallic vein exploration project in the Golden Mining Division[cite: 19]. Located near Shamrock Lake at 2,320 metres elevation, featuring historically trenched quartz-carbonate veins returning rock-channel assays up to 88 g/t Ag, 8.95% Pb, and 4.36% Zn[cite: 21, 22].",
    region: "British Columbia, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793109478/BJ_Property_Mineral_Property_Acquisition_-_Option_Proposal_ldt5qd.png",
    coordinates: [50.45, -116.15], 
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    quickFacts: [
      { label: "Property", value: "BJ Property" }, //[cite: 19]
      { label: "Mining Division", value: "Golden Mining Division" }, //[cite: 19]
      { label: "Area", value: "20.59 Hectares" }, //[cite: 19]
      { label: "Primary Commodities", value: "Ag, Pb, Zn, Cu" }, //[cite: 19]
      {
        label: "Deposit Type",
        value: "I05 - Polymetallic Veins Ag-Pb-Zn ± Au",
      }, //[cite: 21]
      { label: "Status", value: "Early-Stage Exploration / Showing" }, //[cite: 19, 22]
      { label: "Elevation", value: "~2,320 metres" }, //[cite: 21]
    ],
    tags: [
      "Silver",
      "Lead",
      "Zinc",
      "Copper",
      "Polymetallic Veins",
      "Golden Mining Division",
      "Purcell Supergroup",
      "For Sale",
      "Option Available",
    ],
    sections: [
      {
        heading: "Property Overview & Regional Setting",
        type: "paragraph",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793109478/BJ_Property_Mineral_Property_Acquisition_-_Option_Proposal_ldt5qd.png",
        imageCaption:
          "Aerial view and property boundary of the 20.59-hectare BJ Property near Shamrock Lake[cite: 19].",
        content:
          "The BJ Property is an early-stage silver-lead-zinc-copper polymetallic vein exploration project situated in the Golden Mining Division of southeastern British Columbia[cite: 19]. The 20.59-hectare property lies near the south shore of Shamrock Lake at an elevation of approximately 2,320 metres within the Omineca tectonic belt and Ancestral North America terrane[cite: 19, 21]. The property's focused size provides an exploration target centred directly on a documented high-grade polymetallic occurrence within a region known for carbonate-hosted and Mississippi Valley-type mineralization, such as the historic Paradise Mine[cite: 19, 21].",
      },
      {
        heading: "Project Highlights",
        type: "bullet_list",
        content: [
          "Compact 20.59-hectare land position hosting the historic BJ high-grade polymetallic vein occurrence[cite: 19, 23].",
          "Historical 0.5-metre rock-channel sample returning 88 g/t Ag, 8.95% Pb, 4.36% Zn, and 0.05% Cu[cite: 22, 23].",
          "Mineralization occurs within quartz-carbonate veins and fractures hosted in Horsethief Creek Group dolomite[cite: 22].",
          "Structurally controlled vein system associated with a local fold axis and tensional fracturing[cite: 22, 23].",
          "Documented presence of tetrahedrite, which provides a strong vector for silver and antimony enrichment[cite: 22].",
          "Existing historical trenching (two small trenches) exposing the vein structure near Shamrock Lake, with limited documented modern systematic exploration[cite: 22, 23].",
        ],
      },
      {
        heading: "Geological & Structural Setting",
        type: "paragraph",
        content:
          "The regional geology is defined by Proterozoic clastic sedimentary rocks of the Purcell (Aldridge, Creston, Kitchener, Dutch Creek, Mount Nelson formations) and Windermere (Toby Formation, Horsethief Creek Group) supergroups, along with lower Paleozoic strata[cite: 21]. Locally, these rocks have undergone regional greenschist facies metamorphism and significant structural deformation, where folding and overthrusting have created permeable pathways for hydrothermal vein emplacement[cite: 21]. At the BJ occurrence, mineralization is specifically hosted within dolomite of the Monk Formation (Horsethief Creek Group), where tensional fractures developed near a fold axis have acted as traps for sulphide deposition[cite: 22].",
      },
      {
        heading: "Mineralization Styles & Assays",
        type: "table",
        caption:
          "Historical rock-channel sampling from narrow high-grade vein exposures. Results demonstrate tenor but do not represent average property grade or true width[cite: 22].",
        headers: [
          "Sample Type",
          "Interval",
          "Ag (g/t)",
          "Pb (%)",
          "Zn (%)",
          "Cu (%)",
          "Mineralogy",
        ],
        rows: [
          [
            "Rock-channel sample",
            "0.5 m across 0.1 m vein",
            "88",
            "8.95%",
            "4.36%",
            "0.05%",
            "Galena, tetrahedrite, sphalerite, smithsonite[cite: 22]",
          ],
        ],
      },
      {
        heading: "Structural Exploration Model",
        type: "paragraph",
        content:
          "Mineralization at the BJ showing is heavily structurally controlled, occurring in two principal styles: (1) galena-sphalerite-tetrahedrite within fractures and quartz-carbonate veins (with secondary smithsonite), and (2) subvertical quartz veins dominated by galena and tetrahedrite[cite: 22]. Because the mineralization is intimately linked to folding and tensional fracturing, future exploration must expand beyond the historic trenches to map parallel fractures, fold hinges, carbonate contacts, and structural intersections[cite: 22, 23]. This structural framework presents an excellent opportunity for targeted geophysical and geochemical surveys to delineate strike extensions[cite: 23].",
      },
      {
        heading: "Commercial Terms & Acquisition",
        type: "paragraph",
        content:
          "Aurora Gold and Gravels Inc. offers the BJ Property for outright purchase or through a staged option-to-purchase agreement. An outright 100% acquisition can be negotiated via cash and/or share payments, subject to a retained Net Smelter Return (NSR) royalty. Alternatively, a partner may earn up to 100% ownership through staged cash payments, company shares, and exploration expenditures. The vendors propose a 2% NSR royalty structure, with all final purchase prices, commitments, and buyback provisions open to mutual negotiation.",
      },
    ],
  },
  {
    id: "bc-015", // TODO: verify ID sequence
    type: "project",
    title: "Dove Property - British Columbia",
    summary:
      "A 78.50-hectare gold-copper-silver exploration project located approximately 24 kilometres southeast of Valemount, British Columbia[cite: 24]. Encompasses the historic Dove/Ingrid occurrence where structurally controlled quartz veins and stratiform zones within the Malton Gneiss Complex host native gold and copper sulphides[cite: 24]. Includes significant historical drilling and surface assays up to 8.64 g/t Au, 60.5 g/t Ag, and 1.82% Cu[cite: 24].",
    region: "British Columbia, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793109785/Dove_Property_Mineral_Property_Acquisition_-_Option_Proposal_d6fv17.png", // TODO: Upload satellite property map to Cloudinary and insert URL
    coordinates: [52.6833, -119.0833], // TODO: Confirm exact coordinates for Valemount / Malton Gneiss area (Cariboo/Kamloops Mining Divisions)
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    quickFacts: [
      { label: "Property", value: "Dove / Ingrid" }, //[cite: 24]
      { label: "Mining Division", value: "Cariboo and Kamloops" }, //[cite: 24]
      { label: "Area", value: "78.50 Hectares" }, //[cite: 24]
      { label: "Primary Commodities", value: "Au, Cu, Ag" }, //[cite: 24]
      {
        label: "Deposit Type",
        value: "Structurally Controlled Vein / Stratiform",
      }, //[cite: 24, 26, 29]
      { label: "Status", value: "Early-Stage Exploration (Drilled)" }, //[cite: 24, 28]
      { label: "Location", value: "~24 km SE of Valemount, BC" }, //[cite: 24]
    ],
    tags: [
      "Gold",
      "Copper",
      "Silver",
      "Native Gold",
      "Malton Gneiss Complex",
      "Omineca Belt",
      "For Sale",
      "Option Available",
    ],
    sections: [
      {
        heading: "Property Overview & Regional Setting",
        type: "paragraph",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793109785/Dove_Property_Mineral_Property_Acquisition_-_Option_Proposal_d6fv17.png",
        imageCaption: "Satellite overview of the Dove Property[cite: 24].",
        content:
          "The Dove Property is a gold-copper-silver exploration project covering approximately 78.50 hectares in east-central British Columbia, roughly 24 kilometres southeast of Valemount[cite: 24]. The location benefits from proximity to the Yellowhead Highway corridor, providing established transportation infrastructure, accommodation, and supplies[cite: 25]. Situated within the Omineca tectonic belt, the property is underlain by Ancestral North America rocks and encompasses the historic Dove/Ingrid mineral occurrence[cite: 24, 25].",
      },
      {
        heading: "Project Highlights",
        type: "bullet_list",
        content: [
          "Compact 78.50-hectare project centered on a known gold-copper-silver system with documented native gold[cite: 24, 29].",
          "Historical surface sampling returned maximum individual values of 8.64 g/t Au, 60.5 g/t Ag, and 1.82% Cu[cite: 24, 27].",
          "Mineralization occurs in two vertically adjacent structurally controlled zones and two stratiform units within the Malton Gneiss Complex[cite: 24].",
          "Extensive historical database including over 300 metres of diamond drilling across at least 17 holes (1978, 1983, and 1987 programs)[cite: 28, 29].",
          "Strong structural control model indicating mineralization is localized at intersections between mafic-rich metamorphic units, deformation zones, and quartz veining[cite: 26].",
        ],
      },
      {
        heading: "Geological & Structural Architecture",
        type: "paragraph",
        content:
          "Regionally, the area is underlain by Upper Proterozoic metamorphic rocks of the Malton Gneiss Complex[cite: 25]. The dominant local lithologies include quartz-mica schist, amphibolite, and hornblende gneiss, all of which contain massive white quartz veins and stringers[cite: 25]. The sequence has undergone polyphase folding, resulting in a west-northwest-trending regional fold axis[cite: 25]. The nearby North Thompson Valley fault is a major regional structural feature[cite: 25]. Structure is a critical control on mineralization at Dove: gold and copper occur along fractures, foliation surfaces, and within quartz veins localized in deformed, less competent mafic-rich metamorphic zones[cite: 25, 26]. Encouraging historical values were noted along a trend of slickenside lineations, confirming late-stage structural emplacement[cite: 25].",
      },
      {
        heading: "Mineralized Zones",
        type: "bullet_list",
        content: [
          "Lower Mineralized Zone: An approximately 70-metre-long exposure with a 3-metre reported width[cite: 26]. Hosted in quartz veins, hornblende-quartz gneiss, and biotite schist[cite: 26]. 1987 sampling returned 0.10 to 8.64 g/t Au, 0.2 to 51.9 g/t Ag, and <0.01% to 1.82% Cu[cite: 26].",
          "Upper Mineralized Zone: An approximately 20-metre exposure with a 4-5 metre reported width[cite: 26]. Comprises quartz veins, hornblende-biotite-quartz gneiss, and mica schist[cite: 26]. Historical samples returned 0.18 to 7.45 g/t Au, 0.1 to 60.5 g/t Ag, and 0.01 to 1.77% Cu[cite: 26, 27].",
          "Stratiform Units: Two additional mineralized stratiform units were identified during historical diamond drilling[cite: 24, 26].",
        ],
      },
      {
        heading: "Historical High-Grade Assays",
        type: "table",
        caption:
          "Summary of maximum individual historical surface assay results demonstrating local high-grade tenor[cite: 24, 27]. Note: Values represent selective sampling and not average property grade[cite: 27, 28].",
        headers: ["Sample Year / Type", "Au (g/t)", "Ag (g/t)", "Cu (%)"],
        rows: [
          ["1986 - Epidote/Hornblendite Rock Sample", "8.30", "28.3", ">0.5%"], //[cite: 27]
          ["1987 - Maximum Individual Samples", "8.64", "60.5", "1.82%"], //[cite: 24, 27]
        ],
      },
      {
        heading: "Historical Exploration & Drilling Summary",
        type: "paragraph",
        content:
          "Exploration in the area dates back to the early 1970s with regional stream-sediment sampling by Hudson's Bay Minerals[cite: 28]. Following the discovery of malachite during hydro-line construction, the Ingrid claims were staked in 1978 and tested with two short diamond drill holes (~20 metres total)[cite: 27, 28]. A subsequent 7.5-metre hole was drilled in 1983[cite: 27]. The most comprehensive program occurred in 1987, consisting of 14 diamond drill holes totaling 283 metres, geological mapping, soil/rock geochemistry, and 6 kilometres of ground magnetics[cite: 27, 28]. Collectively, the drilling confirmed mineralization over an area of approximately 200 square metres[cite: 27, 29]. Because historical records suggest the irregular presence of coarse native gold (the 'nugget effect'), future evaluation should employ larger sample volumes and metallic-screen fire assays[cite: 28].",
      },
      {
        heading: "Acquisition & Option Terms",
        type: "paragraph",
        content:
          "The Dove Property is offered by Aurora Gold and Gravels Inc. for outright purchase or through a staged option agreement[cite: 30]. An outright 100% acquisition is available via negotiated cash and/or share payments subject to a retained Net Smelter Return (NSR) royalty[cite: 30]. Alternatively, an earn-in option structure can be negotiated combining cash payments, share issuances, and funded exploration commitments[cite: 30]. The vendors propose a 2% NSR royalty as part of the transaction, with all buyback provisions and commercial terms subject to a definitive agreement[cite: 30].",
      },
    ],
  },
  {
    id: "bc-016", // TODO: verify ID sequence
    type: "project",
    title: "Dalvine East Property - British Columbia",
    summary:
      "A 17.06-hectare early-stage gold-silver-copper-bismuth project in the Golden Triangle (Liard Mining Division)[cite: 31, 32]. Encompasses the Upper Gnat Creek occurrence hosted within the Upper Triassic Cake Hill pluton, featuring structurally controlled quartz veins and massive sulphide breccias[cite: 31, 34]. Historical sampling returned peak values of 14.94% Cu, 7.50 g/t Au, and 117.1 g/t Ag[cite: 31, 35].",
    region: "British Columbia, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793109785/Dove_Property_Mineral_Property_Acquisition_-_Option_Proposal_d6fv17.png",
    coordinates: [58.2, -129.8], // TODO: Confirm exact coordinates for Upper Gnat Creek / NTS 104I
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    quickFacts: [
      { label: "Property", value: "Dalvine East (Upper Gnat Creek / Galaxie)" }, //[cite: 31]
      { label: "MINFILE Number", value: "104I 149" }, //[cite: 35]
      { label: "Mining Division", value: "Liard" }, //[cite: 32]
      { label: "Area", value: "17.06 Hectares" }, //[cite: 31]
      { label: "Primary Commodities", value: "Au, Ag, Cu, Bi" }, //[cite: 31]
      { label: "Deposit Type", value: "I06 - Cu±Ag Quartz Veins" }, //[cite: 31, 34]
      { label: "Status", value: "Showing / Early-Stage Exploration" }, //[cite: 31, 35]
    ],
    tags: [
      "Gold",
      "Silver",
      "Copper",
      "Bismuth",
      "Quartz Veins",
      "Golden Triangle",
      "Liard Mining Division",
      "For Sale",
      "Option Available",
    ],
    sections: [
      {
        heading: "Property Overview & Regional Setting",
        type: "paragraph",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793109785/Dove_Property_Mineral_Property_Acquisition_-_Option_Proposal_d6fv17.png",
        imageCaption:
          "Satellite overview of the Dalvine East property[cite: 33].",
        content:
          "The Dalvine East Property is a compact 17.06-hectare early-stage exploration project situated within the Intermontane tectonic belt and Stikine terrane in northern British Columbia[cite: 31, 32]. The property encompasses the historic Upper Gnat Creek occurrence, located on a ridge approximately 1.5 kilometres south of Upper Gnat Lake in the Liard Mining Division[cite: 32]. The broader region forms part of the highly prospective Golden Triangle, characterized by extensive Mesozoic intrusive and volcanic activity that has produced numerous porphyry, intrusion-related, vein, and hydrothermal mineral systems[cite: 32].",
      },
      {
        heading: "Project Highlights",
        type: "bullet_list",
        content: [
          "Compact 17.06-hectare target located in the Golden Triangle exploration district[cite: 31, 38].",
          "Structurally controlled I06 Cu±Ag Quartz Vein mineralization hosted in Upper Triassic Cake Hill plutonic rocks[cite: 31, 34].",
          "Significant polymetallic assays from massive sulphide breccia, including 1.7 g/t Au, 82 g/t Ag, >1% Cu, and 483 ppm Bi[cite: 31, 35].",
          "Peak historical selected grab sampling yielded 14.94% Cu, 7.50 g/t Au, and 117.1 g/t Ag from massive chalcopyrite[cite: 31, 35].",
          "Mineralization is accompanied by strong potassium-feldspar alteration, brecciated wall rocks, and copper oxide staining[cite: 34, 36].",
          "Additional historical copper-sulphide-bearing veinlets documented 140 metres southeast along the ridge, indicating broader system potential[cite: 35].",
        ],
      },
      {
        heading: "Geological & Structural Architecture",
        type: "paragraph",
        content:
          "The property is principally underlain by intrusive rocks of the Upper Triassic Cake Hill pluton, a component of the Jurassic-Triassic Hotailuh batholith[cite: 34]. Intrusive lithologies include hornblende quartz monzonite, granodiorite, and rare hornblende diorite[cite: 34]. Regional mapping immediately west of the Upper Gnat Creek showing indicates the presence of Upper Triassic Stuhini Group volcanic rocks, consisting of andesite, basalt flows, tuff, and breccia[cite: 34]. The juxtaposition of these intrusive rocks with Stuhini volcanics, combined with strong hydrothermal alteration and sulphide-bearing structures, creates a highly favourable environment for Cu-Au-Ag exploration[cite: 34].",
      },
      {
        heading: "Mineralization & Hydrothermal Alteration",
        type: "paragraph",
        content:
          "Mineralization conforms to the I06 Cu±Ag Quartz Veins deposit model, typically developing within faults, fractures, and shear zones[cite: 34]. At Upper Gnat Creek, a gossanous, oxidized, and chlorite-altered diorite to monzodiorite hosts quartz stringers and veins containing chalcopyrite, bornite, and pyrite[cite: 34]. Sulphides locally occur as massive mineralization within quartz veins ranging from 1 to 10 centimetres wide, and the mineralized zone reportedly widens locally into a 20 m x 20 cm pod[cite: 34]. Strong potassium-feldspar alteration halos encircle portions of the mineralized veins[cite: 34, 36]. The strong association of Cu-Au-Ag with elevated Bismuth provides a vital geochemical vector for mapping hydrothermal zoning[cite: 36].",
      },
      {
        heading: "Historical High-Grade Assays (2011-2012)",
        type: "table",
        caption:
          "Summary of selective historical high-grade sampling from the Upper Gnat Creek showing[cite: 35, 36]. Note: These are selected samples and do not represent average property grades[cite: 36].",
        headers: [
          "Year",
          "Sample Material",
          "Cu (%)",
          "Au (g/t)",
          "Ag (g/t)",
          "Bi (ppm)",
        ],
        rows: [
          ["2011", "Massive sulphide breccia", ">1%", "1.7", "82", "483"], //[cite: 35, 36]
          ["2012", "Massive chalcopyrite vein", "14.94%", "7.50", "117.1", "—"], //[cite: 35, 36]
        ],
      },
      {
        heading: "Historical Exploration & Geophysics",
        type: "paragraph",
        image:
          "https://stewartcassiarhighway.com/images/uploads/gallery/RS9859_Stewart_Cassiar-2013_%28369_of_396%29.jpg",
        imageCaption:
          "MINFILE Inventory Detail Report for Upper Gnat Creek (104I 149)[cite: 35].",
        content:
          "Modern exploration of the broader historical Galaxie property included significant regional programs[cite: 37]. In 2011, Finsbury Exploration Ltd. executed a large soil and silt sampling program that successfully identified the massive sulphide breccia at Upper Gnat Creek[cite: 37]. In 2012, Quartz Mountain Resources Ltd. followed up with systematic soil geochemistry and induced polarization (IP) geophysical surveys over high-priority grids[cite: 37]. Because the known chalcopyrite, bornite, and massive pyrite mineralization may produce distinct chargeability responses, compiling and georeferencing this historical IP data against the current 17.06-hectare property boundary is a primary target for future verification[cite: 37].",
      },
      {
        heading: "Acquisition & Option Terms",
        type: "paragraph",
        content:
          "Aurora Gold and Gravels Inc. is offering the Dalvine East Property to groups capable of advancing the project through systematic exploration and drill testing. Deal structures include 100% outright acquisition via negotiated cash and/or share payments, or a staged option-to-purchase agreement earning up to 100% through milestone cash payments, share issuances, and funded exploration expenditures. The vendors require a retained Net Smelter Return (NSR) royalty (e.g., 2%), with all commercial terms, purchase prices, and buyback provisions open to negotiation prior to a definitive agreement.",
      },
    ],
  },
  {
    id: "bc-017",
    type: "project",
    title: "Tets Property - British Columbia",
    summary:
      "A 3,527.51-hectare early-stage copper-gold-silver-molybdenum exploration project situated within the Tahtsa porphyry district of west-central British Columbia[cite: 39]. The property is located approximately 80 km southeast of Houston and lies in close proximity to established porphyry systems including the Huckleberry Mine, Berg deposit, and Poplar deposit[cite: 39, 40]. The project features historical high-grade polymetallic surface sampling (up to 15.4% Cu and 438.86 g/t Ag) and recent 2025 assays confirming significant surface Cu-Au-Mo mineralization (up to 1.306% Cu)[cite: 42, 43].",
    region: "British Columbia, Canada",
    image:
      "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793202842/Capture_d_%C3%A9cran_2026-10-28_165053_blt08n.png", // TODO: Upload Claim Map to Cloudinary and insert URL
    coordinates: [53.846386, -126.956948], // Coordinates from property summary[cite: 39]
    isForSale: true,
    author: "Adamson Geomatics",
    contactEmail: "chris@miningpropertymaps.com",
    quickFacts: [
      { label: "Property", value: "Tets" }, //[cite: 39]
      { label: "District", value: "Tahtsa Porphyry District" }, //[cite: 39]
      { label: "Area", value: "3,527.51 Hectares (19 claims)" }, //[cite: 39]
      { label: "Primary Commodities", value: "Cu, Au, Ag, Mo" }, //[cite: 39]
      { label: "Deposit Type", value: "Porphyry Cu-Mo / Polymetallic Breccia" }, //[cite: 39, 42]
      { label: "Status", value: "Early-Stage Exploration" }, //[cite: 39]
      { label: "Location", value: "~80 km SE of Houston, BC" }, //[cite: 39]
    ],
    tags: [
      "Copper",
      "Gold",
      "Silver",
      "Molybdenum",
      "Tahtsa Porphyry District",
      "Hazelton Group",
      "For Sale",
      "Option Available",
    ],
    sections: [
      {
        heading: "Property Overview & Regional Setting",
        type: "paragraph",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793202842/Capture_d_%C3%A9cran_2026-10-28_165134_s0jctf.png",
        imageCaption:
          "Satellite overview of the Tets Property relative to the Huckleberry, Berg, and Poplar deposits[cite: 40].",
        content:
          "The Tets Property is an early-stage copper-gold-silver-molybdenum exploration project situated within the Tahtsa porphyry district of west-central British Columbia[cite: 39]. Comprising 19 mineral claims covering approximately 3,527.51 hectares, the property is centred at approximately 53.846386°N, 126.956948°W, roughly 80 km southeast of Houston, British Columbia[cite: 39]. The project is strategically positioned in a broader district containing several established porphyry systems, located approximately 21 km from Huckleberry Mine, 30 km from the Berg deposit, and 5.4 km from the Poplar/Thira area[cite: 40]. Access is supported by Highway 16 and a network of forestry and resource roads[cite: 39].",
      },
      {
        heading: "Project Highlights",
        type: "bullet_list",
        content: [
          "Extensive 3,527.51-hectare land package in an established porphyry district with room for expansion[cite: 39].",
          "Historical high-grade surface sampling returning values up to 15.4% Cu and 438.86 g/t Ag[cite: 42].",
          "Historical drilling beneath mineralized trenches intercepted up to 0.77% Cu and 35.3 g/t Ag over 1.52 metres[cite: 42].",
          "Confirmed surface mineralization from the 2025 field program, with highlights including 1.306% Cu, 0.400 g/t Au, 4.28 g/t Ag, and 73.3 ppm Mo[cite: 43].",
          "Large historical soil anomaly (~600 m x 1,300 m) featuring values up to 350 ppm Cu, 2,200 ppm Zn, 290 ppm Pb, and 4.7 ppm Ag[cite: 42].",
          "Complex magnetic geophysical signature coinciding with mapped geological contacts and structural fault intersections[cite: 43].",
        ],
      },
      {
        heading: "Geological & Structural Architecture",
        type: "paragraph",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793202843/Capture_d_%C3%A9cran_2026-10-28_165008_jcbkba.png",
        imageCaption:
          "Bedrock geology and structural fault map of the Tets Property[cite: 41].",
        content:
          "The property is primarily underlain by Middle Jurassic Hazelton Group volcanic and sedimentary rocks, specifically units assigned to the Smithers Formation[cite: 41]. Local lithologies include volcanic flows, tuffs, volcanic breccias, and potential hypabyssal intrusive bodies (altered gabbroic plug and a diabase body)[cite: 41]. Alteration is locally intense, featuring chlorite, montmorillonite, pumpellyite, and calcite[cite: 41]. Several major faults cross or occur adjacent to the property[cite: 41]. The intersections between northeast-southwest and northwest-southeast structural faults are critical exploration targets, as they likely acted as pathways for intrusive emplacement and hydrothermal fluid circulation[cite: 41].",
      },
      {
        heading: "Known Mineralization",
        type: "paragraph",
        image:
          "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793202842/Capture_d_%C3%A9cran_2026-10-28_165038_ohxexo.png",
        imageCaption:
          "High-grade copper-bearing rock sample from the Tets Property[cite: 42].",
        content:
          "The Tets occurrence hosts a broad polymetallic mineral assemblage that includes chalcopyrite, bornite, chalcocite, native copper, sphalerite, galena, and pyrite[cite: 42]. This mineralization has been reported within breccia zones, along fractures, and as open-space fillings[cite: 42]. The presence of extensive surface copper oxide staining and massive sulphide veining confirms an active and robust hydrothermal system[cite: 41, 42].",
      },
      {
        heading: "Recent 2025 Exploration Assays",
        type: "table",
        caption:
          "Significant Cu-Au-Mo assay results from the 2025 field sampling program, demonstrating percent-level copper mineralization accompanied by gold and molybdenum at surface[cite: 43].",
        headers: ["Sample ID", "Cu (%)", "Au (g/t)", "Ag (g/t)", "Mo (ppm)"],
        rows: [
          ["89026", "1.306%", "0.400", "4.28", "73.3"], //[cite: 43]
          ["89029", "0.69%", "0.267", "—", "15.4"], //[cite: 43]
          ["89033", "0.5605%", "0.268", "—", "50.5"], //[cite: 43]
          ["89034", "0.37%", "0.164", "—", "28.1"], //[cite: 43]
        ],
      },
      {
        heading: "Geophysical Targeting",
        type: "paragraph",
        content:
          "Airborne magnetic data outlines a complex environment across the property[cite: 43]. A prominent magnetic-high domain occurs northwest of the principal claim block, alongside a sharp magnetic gradient near tenures 1139030, 1139024, and 1139025[cite: 43]. A relatively compact magnetic anomaly is located near tenure 1139025, and an elongate north-northeast to south-southwest magnetic feature extends through the central and southeastern portions of the property[cite: 43]. The eastern portion contains closely spaced magnetic highs and lows that broadly coincide with mapped geological contacts and faults, presenting immediate targets for field verification[cite: 43].",
      },
      {
        heading: "Commercial Option Terms",
        type: "paragraph",
        content:
          "The Tets Property is available for outright purchase or through a staged option agreement[cite: 45]. The vendors are seeking a partner capable of advancing the project through systematic exploration and drill testing[cite: 45]. A 100% acquisition is possible via negotiated cash and/or share payments, subject to a retained Net Smelter Return (NSR) royalty[cite: 45]. Alternatively, a company may earn up to 100% ownership through staged cash payments, company shares, and exploration expenditures[cite: 45]. The vendors propose a 2% NSR royalty with all final royalty, buyback provisions, and purchase price terms subject to a definitive agreement[cite: 45].",
      },
      // rest of images gallery
      {
        heading: "Property Images",
        type: "ImageGallery",
        galleryType: "mosaic",
        images: [
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793202843/Capture_d_%C3%A9cran_2026-10-28_165219_lf2yvy.png",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793202843/Capture_d_%C3%A9cran_2026-10-28_165155_c5vtnp.png",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793202843/Capture_d_%C3%A9cran_2026-10-28_165204_hx2sdw.png",
          },
          {
            src: "https://res.cloudinary.com/dfytfu2jq/image/upload/v1793202843/Capture_d_%C3%A9cran_2026-10-28_165211_g2eked.png",
          },
        ],
      },
    ],
  },
];
