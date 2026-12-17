/**
 * Shri Sudharsana Engineering Works — site content and image paths.
 *
 * Edit this file to change contact details, statistics, project entries,
 * and image locations. Page layout does not need to change.
 *
 * Image paths are relative to the site root. When a file is missing, the
 * matching illustration in `fallbacks` is shown. A full https URL also works,
 * so these paths can later point at Cloudinary or another image host.
 *
 * Expected local files (drop in a photo using the name below and it appears):
 *   assets/logo/company-logo.png
 *   assets/images/hero/highmast-hero.jpg
 *   assets/images/services/high-mast-lighting.jpg
 *   assets/images/services/highway-road-lighting.jpg
 *   assets/images/services/park-street-lighting.jpg
 *   assets/images/services/house-building-wiring.jpg
 *   assets/images/services/after-sales-service.jpg
 *   assets/images/projects/project-01.jpg … project-06.jpg
 *
 * Leave phone, email, address and licence as empty strings or the
 * [PLACEHOLDER] text until the company confirms them. Do not invent figures.
 */
window.SITE = {
  siteUrl: "https://example.com",

  company: {
    name: "Shri Sudharsana Engineering Works",
    phone: "[PLACEHOLDER]",
    email: "[PLACEHOLDER]",
    address: "[PLACEHOLDER]",
    serviceArea: "Tamil Nadu and other states",
    licence: ""
  },

  stats: [
    { value: "[XX]+", label: "Projects completed" },
    { value: "[XX] years", label: "Years of experience" },
    { value: "[XX]+", label: "Districts and states served" },
    { value: "Government + Private", label: "Contracts" }
  ],

  images: {
    logo: "assets/logo/company-logo.png",
    hero: "assets/images/hero/highmast-hero.jpg",
    services: {
      "high-mast-lighting": "assets/images/services/high-mast-lighting.jpg",
      "highway-road-lighting": "assets/images/services/highway-road-lighting.jpg",
      "park-street-lighting": "assets/images/services/park-street-lighting.jpg",
      "house-building-wiring": "assets/images/services/house-building-wiring.jpg",
      "after-sales-service": "assets/images/services/after-sales-service.jpg"
    }
  },

  fallbacks: {
    logo: "assets/images/fallbacks/logo-mark.svg",
    hero: "assets/images/fallbacks/hero-highmast.svg",
    services: {
      "high-mast-lighting": "assets/images/fallbacks/service-highmast.svg",
      "highway-road-lighting": "assets/images/fallbacks/service-highway.svg",
      "park-street-lighting": "assets/images/fallbacks/service-park.svg",
      "house-building-wiring": "assets/images/fallbacks/service-building.svg",
      "after-sales-service": "assets/images/fallbacks/service-aftersales.svg"
    }
  },

  /**
   * Project register. `image` is the photograph to add.
   * `fallback` is used when that file is not in the folder yet.
   * category must be "Government" or "Private".
   */
  projects: [
    {
      id: "project-01",
      name: "[Project name]",
      location: "[Location]",
      category: "Government",
      year: "[Year]",
      description: "Project description to be added.",
      image: "assets/images/projects/project-01.jpg",
      fallback: "assets/images/fallbacks/project-01.svg",
      alt: "Placeholder for a high mast lighting project photograph"
    },
    {
      id: "project-02",
      name: "[Project name]",
      location: "[Location]",
      category: "Government",
      year: "[Year]",
      description: "Project description to be added.",
      image: "assets/images/projects/project-02.jpg",
      fallback: "assets/images/fallbacks/project-02.svg",
      alt: "Placeholder for a highway lighting project photograph"
    },
    {
      id: "project-03",
      name: "[Project name]",
      location: "[Location]",
      category: "Private",
      year: "[Year]",
      description: "Project description to be added.",
      image: "assets/images/projects/project-03.jpg",
      fallback: "assets/images/fallbacks/project-03.svg",
      alt: "Placeholder for a street lighting project photograph"
    },
    {
      id: "project-04",
      name: "[Project name]",
      location: "[Location]",
      category: "Government",
      year: "[Year]",
      description: "Project description to be added.",
      image: "assets/images/projects/project-04.jpg",
      fallback: "assets/images/fallbacks/project-04.svg",
      alt: "Placeholder for a park lighting project photograph"
    },
    {
      id: "project-05",
      name: "[Project name]",
      location: "[Location]",
      category: "Private",
      year: "[Year]",
      description: "Project description to be added.",
      image: "assets/images/projects/project-05.jpg",
      fallback: "assets/images/fallbacks/project-05.svg",
      alt: "Placeholder for a building electrical works project photograph"
    },
    {
      id: "project-06",
      name: "[Project name]",
      location: "[Location]",
      category: "Government",
      year: "[Year]",
      description: "Project description to be added.",
      image: "assets/images/projects/project-06.jpg",
      fallback: "assets/images/fallbacks/project-06.svg",
      alt: "Placeholder for a road lighting project photograph"
    }
  ]
};
