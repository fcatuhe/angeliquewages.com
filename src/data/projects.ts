export interface ImageMedia {
  kind: 'image';
  src: string;
  width: number;
  height: number;
  alt: string;
  frame?: string;
  objectPosition?: string;
}

export interface VideoMedia {
  kind: 'video';
  src: string;
  poster: string;
  width: number;
  height: number;
  alt: string;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  frame?: string;
}

export interface EmbedMedia {
  kind: 'embed';
  url: string;
  title: string;
  aspect?: string;
}

export type MediaItem = ImageMedia | VideoMedia | EmbedMedia;

export interface HomepageItem {
  slug?: string;
  zoomable?: boolean;
  title: string;
  span?: number;
  media: ImageMedia | VideoMedia;
}

export interface HomepageSection {
  title: string;
  layout: 'columnized' | 'grid';
  columns?: number;
  items: HomepageItem[];
}

export type ProjectBlock =
  | { type: 'media'; label?: string; caption?: string; item: MediaItem }
  | { type: 'grid'; label?: string; caption?: string; columns: number; gap?: string; items: (ImageMedia | VideoMedia)[] }
  | { type: 'justify'; label?: string; caption?: string; items: ImageMedia[] }
  | { type: 'slideshow'; label?: string; caption?: string; items: ImageMedia[] };

export interface Project {
  slug: string;
  category: string;
  client: string;
  headline: string;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  copy: string[];
  blocks: ProjectBlock[];
  team: string[];
  results?: string;
  year?: string;
}

export const homepageSections: HomepageSection[] = [
  {
    "title": "360 Campaigns",
    "layout": "columnized",
    "items": [
      {
        "slug": "ioniq",
        "title": "Hyundai IONIQ - Global Brand Launch",
        "span": 2,
        "media": {
          "kind": "video",
          "src": "/media/videos/ioniq-cut-P32269.mp4",
          "poster": "/media/videos/ioniq-cut-P32269-poster.webp",
          "width": 1280,
          "height": 720,
          "alt": "Hyundai IONIQ Global Brand Launch campaign film preview",
          "autoplay": true,
          "loop": true,
          "muted": true
        }
      },
      {
        "slug": "kia",
        "title": "Kia Stonic - It’s Never Enough",
        "media": {
          "kind": "image",
          "src": "/media/images/kiastoniceneverenough-T32384.webp",
          "width": 1800,
          "height": 1200,
          "alt": "Kia Stonic It's Never Enough 360 campaign visual",
          "frame": "16/9"
        }
      },
      {
        "slug": "saudi",
        "title": "Hyundai - Safe Care (Saudi Arabia)",
        "media": {
          "kind": "image",
          "src": "/media/images/hyundai-6392-M32384.webp",
          "width": 1800,
          "height": 1080,
          "alt": "Hyundai Safe Care Saudi Arabia campaign visual",
          "frame": "16/9",
          "objectPosition": "50% 62.9%"
        }
      }
    ]
  },
  {
    "title": "Social Activations",
    "layout": "grid",
    "columns": 3,
    "items": [
      {
        "slug": "mini",
        "title": "MINI - The Love Hack",
        "media": {
          "kind": "image",
          "src": "/media/images/capture-decran-2026-11-13-a-13-49-47-Z32282.webp",
          "width": 1800,
          "height": 995,
          "alt": "MINI The Love Hack rainbow emissions label campaign",
          "frame": "16/9"
        }
      },
      {
        "slug": "lego",
        "title": "LEGO x Peugeot - Hyper Car. Mini Decor.",
        "media": {
          "kind": "image",
          "src": "/media/images/visual-1-photo-martin-palm-T32269.webp",
          "width": 1440,
          "height": 1800,
          "alt": "Peugeot 9X8 LEGO Technic miniature decor by Martin Palm",
          "frame": "16/9"
        }
      },
      {
        "slug": "girls-like-cars-too",
        "title": "Peugeot - Girls Like Cars Too",
        "media": {
          "kind": "image",
          "src": "/media/images/peugeot-girls-like-cars-too-H32282.webp",
          "width": 900,
          "height": 506,
          "alt": "Peugeot Girls Like Cars Too social activation campaign",
          "frame": "16/9"
        }
      },
      {
        "slug": "205",
        "title": "Peugeot - 205 Stories",
        "media": {
          "kind": "image",
          "src": "/media/images/capture-decran-2026-11-12-a-23-07-10-X32273.webp",
          "width": 750,
          "height": 610,
          "alt": "Peugeot 205 Stories 40th anniversary campaign",
          "frame": "16/9"
        }
      },
      {
        "slug": "zomnia",
        "title": "Mey Bodywear - This Ad Makes You Sleep",
        "media": {
          "kind": "image",
          "src": "/media/images/zomnia-thumb-H32384.webp",
          "width": 1800,
          "height": 1008,
          "alt": "Mey Bodywear Zomnia playable sleep ad campaign",
          "frame": "16/9"
        }
      }
    ]
  },
  {
    "title": "TV & Digital Films",
    "layout": "grid",
    "columns": 3,
    "items": [
      {
        "slug": "genesis",
        "title": "Genesis - The Morning of Life",
        "media": {
          "kind": "image",
          "src": "/media/images/capture-decran-2026-11-13-a-12-44-17-X32282.webp",
          "width": 1800,
          "height": 938,
          "alt": "Genesis G70 The Morning of Life TV campaign",
          "frame": "16/9"
        }
      },
      {
        "slug": "sonic",
        "title": "McDonald’s - Sonic Supercharge",
        "media": {
          "kind": "image",
          "src": "/media/images/capture-decran-2026-11-13-a-13-51-01-W32282.webp",
          "width": 1800,
          "height": 975,
          "alt": "McDonald's Happy Meal Sonic Supercharge digital film",
          "frame": "16/9"
        }
      },
      {
        "slug": "mcdo-x-panini",
        "title": "McDonald’s x Panini - Sports Are In The Cards",
        "media": {
          "kind": "video",
          "src": "/media/videos/panini-cut-6-X32269.mp4",
          "poster": "/media/videos/panini-cut-6-X32269-poster.webp",
          "width": 1280,
          "height": 670,
          "alt": "McDonald's x Panini Sports Are In The Cards film preview",
          "autoplay": true,
          "loop": true,
          "muted": true,
          "frame": "16/9"
        }
      }
    ]
  },
  {
    "title": "Reactive + Proactive",
    "layout": "grid",
    "columns": 3,
    "items": [
      {
        "slug": "free-the-lion",
        "title": "OPEn / Peugeot - Free The Lion",
        "media": {
          "kind": "video",
          "src": "/media/videos/lioooon-tile.mp4",
          "poster": "/media/videos/lioooon-tile-poster.webp",
          "width": 640,
          "height": 360,
          "alt": "OPEn Free The Lion farewell video for Peugeot",
          "autoplay": true,
          "loop": true,
          "muted": true,
          "frame": "16/9"
        }
      },
      {
        "zoomable": true,
        "title": "Air France - /imaginez Los Angeles",
        "media": {
          "kind": "image",
          "src": "/media/images/capture-decran-2026-11-13-a-11-27-29-L32281.webp",
          "width": 1800,
          "height": 928,
          "alt": "Air France /imaginez Los Angeles reactive print visual",
          "frame": "16/9"
        }
      },
      {
        "slug": "dear-bees",
        "title": "Edeka - The Bee Board",
        "media": {
          "kind": "image",
          "src": "/media/images/bee-01-1-1-N32384.webp",
          "width": 1800,
          "height": 1080,
          "alt": "Edeka The Bee Board billboard made with bee food",
          "frame": "16/9"
        }
      }
    ]
  },
  {
    "title": "Social Media Content",
    "layout": "grid",
    "columns": 3,
    "items": [
      {
        "slug": "nissan",
        "title": "Nissan - Tokyo Thrill",
        "media": {
          "kind": "image",
          "src": "/media/images/capture-decran-2026-11-13-a-14-13-57-S32283.webp",
          "width": 1214,
          "height": 678,
          "alt": "Nissan Ariya Tokyo Thrill social media content",
          "frame": "16/9"
        }
      },
      {
        "slug": "bic",
        "title": "BIC - Light Up The Feed",
        "media": {
          "kind": "image",
          "src": "/media/images/capture-decran-2026-11-13-a-17-29-46-A32285.webp",
          "width": 604,
          "height": 686,
          "alt": "BIC Light Up The Feed social media content",
          "frame": "16/9",
          "objectPosition": "50% 22.8%"
        }
      }
    ]
  }
];

export const projects: Project[] = [
  {
    "slug": "ioniq",
    "category": "360 Campaigns",
    "client": "Hyundai",
    "headline": "IONIQ GLOBAL BRAND LAUNCH",
    "seoTitle": "Hyundai IONIQ Global Brand Launch / Angélique Wages",
    "seoDescription": "Global brand launch campaign for Hyundai IONIQ by Jung von Matt, copywriting by Angélique Wages. Clio Awards Shortlist 2021.",
    "ogImage": "/media/images/print-tomorrow-I32331.webp",
    "copy": [
      "What if you could change the world?",
      "Electric driving reshuffles the cards because now, we can all be in charge.",
      "Of the way we move, time, space, and our impact on the planet."
    ],
    "blocks": [
      {
        "type": "media",
        "item": {
          "kind": "embed",
          "url": "https://player.vimeo.com/video/482052401?h=8882078969",
          "title": "Hyundai IONIQ 'I'm in charge' campaign film",
          "aspect": "16/9"
        }
      },
      {
        "type": "justify",
        "items": [
          {
            "kind": "image",
            "src": "/media/images/print-tomorrow-I32331.webp",
            "width": 1800,
            "height": 1351,
            "alt": "Hyundai IONIQ print campaign - Tomorrow"
          },
          {
            "kind": "image",
            "src": "/media/images/print-time-A32331.webp",
            "width": 1800,
            "height": 743,
            "alt": "Hyundai IONIQ print campaign - Time"
          },
          {
            "kind": "image",
            "src": "/media/images/ioniq-assets-R32331.webp",
            "width": 600,
            "height": 338,
            "alt": "Hyundai IONIQ animated campaign assets"
          },
          {
            "kind": "image",
            "src": "/media/images/ioniq-assets-2-C32331.webp",
            "width": 450,
            "height": 254,
            "alt": "Hyundai IONIQ animated campaign assets 2"
          }
        ]
      }
    ],
    "team": [
      "Client: Hyundai",
      "Agency: Jung von Matt",
      "Creative Directors: Rico Noel / Matthias Hess",
      "Copywriter: Angélique Wages",
      "Art Director: Amalia Ambartsumyan",
      "Account Manager: Thien Nguyen",
      "Production: Akkurat",
      "Director: Amber Grace Johnson",
      "Year: 2021"
    ],
    "results": "Clio Awards Shortlist 2021",
    "year": "2021"
  },
  {
    "slug": "kia",
    "category": "360 Campaigns",
    "client": "Kia",
    "headline": "IT’S NEVER ENOUGH",
    "seoTitle": "Kia Stonic It’s Never Enough / Angélique Wages",
    "seoDescription": "360 campaign for Kia Stonic by Jung von Matt: 'For those who never get enough of life'. Copywriting by Angélique Wages.",
    "ogImage": "/media/images/kiastoniceneverenough-F32384.webp",
    "copy": [
      "How to appeal to a target group that always wants more?",
      "With never-ending fun, literally.",
      "This campaign is called “For those who never get enough of life”... and never ends."
    ],
    "blocks": [
      {
        "type": "media",
        "item": {
          "kind": "embed",
          "url": "https://player.vimeo.com/video/235716322",
          "title": "Kia Stonic 'Never Enough' campaign film",
          "aspect": "16/9"
        }
      },
      {
        "type": "grid",
        "label": "Print",
        "columns": 3,
        "gap": "0.4rem",
        "items": [
          {
            "kind": "image",
            "src": "/media/images/kia-V32384.webp",
            "width": 1600,
            "height": 1067,
            "alt": "Kia Stonic print visual 1"
          },
          {
            "kind": "image",
            "src": "/media/images/kiastoniceneverenough-F32384.webp",
            "width": 1800,
            "height": 1200,
            "alt": "Kia Stonic print visual 2"
          },
          {
            "kind": "image",
            "src": "/media/images/kiastonic-Z32384.webp",
            "width": 1800,
            "height": 1200,
            "alt": "Kia Stonic print visual 3"
          }
        ]
      },
      {
        "type": "media",
        "label": "Campaign Case Film",
        "item": {
          "kind": "embed",
          "url": "https://www.youtube-nocookie.com/embed/AggdPspMFkU",
          "title": "Kia Stonic Campaign Case Film",
          "aspect": "16/9"
        }
      }
    ],
    "team": [
      "Client: Kia",
      "Agency: Jung von Matt",
      "Creative Directors: Francesco Poletti, Florian Hubrich",
      "Copywriter: Saurabh Kejriwal, Angélique Wages",
      "Art Director: Aaron Nielsen, Tomic Lee",
      "Production: Markenfilm",
      "Director: Qadmo Quintero",
      "Photographer: Thomas Motta",
      "Year: 2017"
    ],
    "year": "2017"
  },
  {
    "slug": "saudi",
    "category": "360 Campaigns",
    "client": "Hyundai",
    "headline": "SAFE CARE",
    "seoTitle": "Hyundai Safe Care Saudi Arabia / Angélique Wages",
    "seoDescription": "Hyundai Safe Care 360 campaign empowering women drivers in Saudi Arabia, by Jung von Matt. Copywriting by Angélique Wages.",
    "ogImage": "/media/images/hyundai-6392-X32384.webp",
    "copy": [
      "In 2019, Saudi women were finally allowed to drive!",
      "Yet they didn’t. This campaign empowered them to drive by showing them they are already the best driver for the family.",
      "Because they’ve got all the features needed."
    ],
    "blocks": [
      {
        "type": "media",
        "item": {
          "kind": "embed",
          "url": "https://player.vimeo.com/video/371408389",
          "title": "Hyundai Safe Care Saudi Arabia film",
          "aspect": "16/9"
        }
      },
      {
        "type": "justify",
        "items": [
          {
            "kind": "image",
            "src": "/media/images/hyundai-5917-O32384.webp",
            "width": 1800,
            "height": 1200,
            "alt": "Hyundai Safe Care campaign still 1"
          },
          {
            "kind": "image",
            "src": "/media/images/hyundai-5322-Z32384.webp",
            "width": 1800,
            "height": 1200,
            "alt": "Hyundai Safe Care campaign still 2"
          },
          {
            "kind": "image",
            "src": "/media/images/hyundai-5492-L32384.webp",
            "width": 1800,
            "height": 1200,
            "alt": "Hyundai Safe Care campaign still 3"
          },
          {
            "kind": "image",
            "src": "/media/images/saudi-P32384.webp",
            "width": 432,
            "height": 720,
            "alt": "Hyundai Safe Care animated campaign visual"
          },
          {
            "kind": "image",
            "src": "/media/images/hyundai-6392-X32384.webp",
            "width": 1800,
            "height": 1080,
            "alt": "Hyundai Safe Care campaign still 4"
          }
        ]
      }
    ],
    "team": [
      "Client: Hyundai",
      "Agency: Jung von Matt",
      "Creative Directors: Anna Rondolino",
      "Copywriter: Angélique Wages, Diana Tannos",
      "Art Director: Francesca Montrucchio, Boreum Kim",
      "Production: Markenfilm",
      "Director: Runar Ingi",
      "Year: 2019"
    ],
    "year": "2019"
  },
  {
    "slug": "mini",
    "category": "Social Activations",
    "client": "MINI",
    "headline": "THE LOVE HACK",
    "seoTitle": "MINI The Love Hack / Angélique Wages",
    "seoDescription": "MINI The Love Hack social activation turning mandatory car emissions labels into a rainbow BIG LOVE diversity message. Copywriting by Angélique Wages.",
    "ogImage": "/media/images/mini-love-label-1a-en-N32346.webp",
    "copy": [
      "New law, new hack.",
      "You have to show emissions on every car ad?",
      "Then we add two more colors to it, spreading the brand’s message: BIG LOVE for diversity."
    ],
    "blocks": [
      {
        "type": "media",
        "item": {
          "kind": "image",
          "src": "/media/images/mini-love-label-1a-en-N32346.webp",
          "width": 1500,
          "height": 844,
          "alt": "MINI The Love Hack hero visual"
        }
      },
      {
        "type": "grid",
        "label": "Instagram Story:",
        "columns": 7,
        "gap": "calc(0.1 * var(--unit))",
        "items": [
          {
            "kind": "image",
            "src": "/media/images/img-9234-N32346.webp",
            "width": 359,
            "height": 640,
            "alt": "MINI Love Hack Instagram Story frame 1"
          },
          {
            "kind": "image",
            "src": "/media/images/img-9236-A32346.webp",
            "width": 359,
            "height": 640,
            "alt": "MINI Love Hack Instagram Story frame 2"
          },
          {
            "kind": "image",
            "src": "/media/images/img-9237-E32346.webp",
            "width": 359,
            "height": 640,
            "alt": "MINI Love Hack Instagram Story frame 3"
          },
          {
            "kind": "image",
            "src": "/media/images/img-9239-H32346.webp",
            "width": 359,
            "height": 640,
            "alt": "MINI Love Hack Instagram Story frame 4"
          },
          {
            "kind": "image",
            "src": "/media/images/img-9240-O32346.webp",
            "width": 359,
            "height": 640,
            "alt": "MINI Love Hack Instagram Story frame 5"
          },
          {
            "kind": "image",
            "src": "/media/images/img-9241-A32346.webp",
            "width": 359,
            "height": 640,
            "alt": "MINI Love Hack Instagram Story frame 6"
          },
          {
            "kind": "image",
            "src": "/media/images/img-9243-L32346.webp",
            "width": 359,
            "height": 640,
            "alt": "MINI Love Hack Instagram Story frame 7"
          }
        ]
      },
      {
        "type": "grid",
        "label": "We added the Love Label to all our current digital content:",
        "columns": 2,
        "gap": "calc(1.7 * var(--unit))",
        "items": [
          {
            "kind": "image",
            "src": "/media/images/mini-love-label-4-fr-L32346.webp",
            "width": 1500,
            "height": 844,
            "alt": "MINI Love Label digital content FR 1"
          },
          {
            "kind": "image",
            "src": "/media/images/mini-love-label-3-fr-J32346.webp",
            "width": 1500,
            "height": 844,
            "alt": "MINI Love Label digital content FR 2"
          },
          {
            "kind": "image",
            "src": "/media/images/mini-love-label-2a-en-L32346.webp",
            "width": 1500,
            "height": 844,
            "alt": "MINI Love Label digital content EN"
          },
          {
            "kind": "image",
            "src": "/media/images/mini-love-label-7-cover-R32346.webp",
            "width": 1640,
            "height": 720,
            "alt": "MINI Love Label cover visual"
          }
        ]
      },
      {
        "type": "grid",
        "label": "And replied to all our competitors’ posts to encourage them to use our Love Label, too:",
        "columns": 3,
        "gap": "calc(5.2 * var(--unit))",
        "items": [
          {
            "kind": "image",
            "src": "/media/images/capture-decran-2022-07-24-a-15-31-47-Z32346.webp",
            "width": 436,
            "height": 1104,
            "alt": "MINI social reply to competitor 1"
          },
          {
            "kind": "image",
            "src": "/media/images/capture-decran-2022-07-24-a-15-21-44-R32346.webp",
            "width": 408,
            "height": 1102,
            "alt": "MINI social reply to competitor 2"
          },
          {
            "kind": "image",
            "src": "/media/images/capture-decran-2022-07-24-a-15-18-05-W32346.webp",
            "width": 672,
            "height": 1354,
            "alt": "MINI social reply to competitor 3"
          }
        ]
      }
    ],
    "team": [
      "Client: MINI",
      "Agency: Media Monks",
      "Creative Director: (vacant)",
      "Copywriter: Angélique Wages",
      "Art Directors: Domenico Prestopino, Thomas Grandperret",
      "Account Manager: Arthur Piaulet",
      "Production: In-house"
    ],
    "year": "2022"
  },
  {
    "slug": "lego",
    "category": "Social Activations",
    "client": "LEGO",
    "headline": "HYPER CAR. MINI DECOR.",
    "seoTitle": "LEGO x Peugeot 9X8 Hyper Car. Mini Decor. / Angélique Wages",
    "seoDescription": "Peugeot 9X8 LEGO Technic social activation with Martin Palm, generating over 45 million organic views on Instagram. Copywriting by Angélique Wages at TBWA.",
    "ogImage": "/media/images/visual-1-photo-martin-palm-V32332.webp",
    "copy": [
      "Peugeot launched the new 9X8 Lego Technic for Christmas.",
      "So we made it look larger than life in miniature decors with creator Martin Palm.",
      "It got so big that it became the most popular post on Peugeot’s Instagram with over 45 million organic views."
    ],
    "blocks": [
      {
        "type": "grid",
        "columns": 3,
        "gap": "1rem",
        "items": [
          {
            "kind": "image",
            "src": "/media/images/visual-2-photo-martin-palm-K32332.webp",
            "width": 1440,
            "height": 1800,
            "alt": "Peugeot 9X8 LEGO Technic miniature photography 1 by Martin Palm"
          },
          {
            "kind": "image",
            "src": "/media/images/visual-1-photo-martin-palm-V32332.webp",
            "width": 1440,
            "height": 1800,
            "alt": "Peugeot 9X8 LEGO Technic miniature photography 2 by Martin Palm"
          },
          {
            "kind": "image",
            "src": "/media/images/visual-3-photo-martin-palm-O32332.webp",
            "width": 1440,
            "height": 1800,
            "alt": "Peugeot 9X8 LEGO Technic miniature photography 3 by Martin Palm"
          }
        ]
      },
      {
        "type": "media",
        "item": {
          "kind": "embed",
          "url": "https://www.youtube-nocookie.com/embed/0LuWDlCw1J0",
          "title": "Peugeot x LEGO Gets Big behind-the-scenes film",
          "aspect": "16/9"
        }
      }
    ],
    "team": [
      "Client: Peugeot",
      "Agency: TBWA",
      "Creative Director: Remi Jamin",
      "Copywriter: Angélique Wages",
      "Art Director: Thomas Grandperret",
      "Account Manager: Lena Lieuvin",
      "Production: Martin Palm",
      "Year: 2023"
    ],
    "results": "+45 million organic views",
    "year": "2023"
  },
  {
    "slug": "girls-like-cars-too",
    "category": "Social Activations",
    "client": "Peugeot",
    "headline": "GIRLS LIKE CARS TOO",
    "seoTitle": "Peugeot Girls Like Cars Too / Angélique Wages",
    "seoDescription": "Peugeot Girls Like Cars Too social activation by TBWA Paris, encouraging young girls to trade toys for miniature cars. Copywriting by Angélique Wages.",
    "ogImage": "/media/images/peugeot-girls-like-cars-too-H32282.webp",
    "copy": [
      "Many women fear driving, because bias towards them starts from a young age.",
      "We decided to encourage them to break this cycle. And trade their toys for a little toycar.",
      "This empowering campaign became so successful it broke our toycar provider’s website. And those of our competitors, too."
    ],
    "blocks": [
      {
        "type": "media",
        "item": {
          "kind": "embed",
          "url": "https://www.youtube-nocookie.com/embed/8VohomCZRR8",
          "title": "Peugeot - Girls Like Cars Too campaign film",
          "aspect": "16/9"
        }
      }
    ],
    "team": [
      "Client: Peugeot",
      "Agency: TBWA",
      "Creative Directors: Remi Jamin",
      "Copywriter: James Watkins, Angélique Wages",
      "Art Director: Thomas Grandperret",
      "Account Manager: Lena Lieuvin",
      "Production: Wassup",
      "Year: 2023"
    ],
    "results": "So many people tried to get the miniature cars, it crashed the whole platform for us and our competitors.",
    "year": "2023"
  },
  {
    "slug": "205",
    "category": "Social Activations",
    "client": "Peugeot",
    "headline": "205 STORIES",
    "seoTitle": "Peugeot 205 Stories / Angélique Wages",
    "seoDescription": "Peugeot 205 40th anniversary brand and social content series published across 43 markets simultaneously. Copywriting by Angélique Wages at TBWA.",
    "ogImage": "/media/images/capture-decran-2026-11-12-a-23-07-10-X32273.webp",
    "copy": [
      "The 205 is one of the most iconic French cars.",
      "For its 40th birthday, we joined its anniversary event to create brand content and social content.",
      "Our 205 stories feature owners of iconic 205 cars and their passion for it."
    ],
    "blocks": [
      {
        "type": "grid",
        "columns": 3,
        "gap": "calc(10 * var(--unit))",
        "items": [
          {
            "kind": "video",
            "src": "/media/videos/205-story-karolina-T32332.mp4",
            "poster": "/media/videos/205-story-karolina-T32332-poster.webp",
            "width": 720,
            "height": 1280,
            "alt": "Peugeot 205 Story - Karolina"
          },
          {
            "kind": "video",
            "src": "/media/videos/205stories-chris-X32332.mp4",
            "poster": "/media/videos/205stories-chris-X32332-poster.webp",
            "width": 720,
            "height": 1280,
            "alt": "Peugeot 205 Story - Chris"
          },
          {
            "kind": "video",
            "src": "/media/videos/205stories-franck-off-M32332.mp4",
            "poster": "/media/videos/205stories-franck-off-M32332-poster.webp",
            "width": 720,
            "height": 1280,
            "alt": "Peugeot 205 Story - Franck"
          }
        ]
      },
      {
        "type": "grid",
        "label": "We also created further content around the event:",
        "columns": 2,
        "gap": "calc(10 * var(--unit))",
        "items": [
          {
            "kind": "video",
            "src": "/media/videos/205v208-L32346.mp4",
            "poster": "/media/videos/205v208-L32346-poster.webp",
            "width": 720,
            "height": 1280,
            "alt": "Peugeot 205 vs 208 social video 1"
          },
          {
            "kind": "video",
            "src": "/media/videos/205v208-2-K32346.mp4",
            "poster": "/media/videos/205v208-2-K32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Peugeot 205 vs 208 social video 2"
          }
        ]
      }
    ],
    "team": [
      "Client: Peugeot",
      "Agency: TBWA",
      "Creative Directors: Remi Jamin",
      "Copywriter: Angélique Wages",
      "Art Director: Thomas Grandperret",
      "Account Manager: Lena Lieuvin",
      "Production: Wassup",
      "Year: 2023"
    ],
    "results": "Published across 43 markets simultaneously.",
    "year": "2023"
  },
  {
    "slug": "zomnia",
    "category": "Social Activations",
    "client": "Mey Bodywear",
    "headline": "THIS AD MAKES YOU SLEEP",
    "seoTitle": "Mey Bodywear This Ad Makes You Sleep / Angélique Wages",
    "seoDescription": "German Digital Awards Winner 2020: Facebook playable sleep mini-game for Mey Bodywear by Jung von Matt. Copywriting by Angélique Wages.",
    "ogImage": "/media/images/zomnia-thumb-H32384.webp",
    "copy": [
      "25% of Germans suffer from sleep disorders. Well, Mey sells one of the most comfortable sleepwear.",
      "To promote their range, we created a Facebook mini-game specifically designed to make you sleep.",
      "It pops up at night, when you’re spending sleepless time scrolling, to help you fall asleep using fractal shapes."
    ],
    "blocks": [
      {
        "type": "media",
        "item": {
          "kind": "image",
          "src": "/media/images/mey-jvm-fb-en-V32384.webp",
          "width": 1800,
          "height": 1013,
          "alt": "Mey Bodywear Facebook playable ad preview"
        }
      },
      {
        "type": "slideshow",
        "items": [
          {
            "kind": "image",
            "src": "/media/images/mey-game-screens-01-S32384.webp",
            "width": 1800,
            "height": 1013,
            "alt": "Mey Zomnia playable ad game screens 1"
          },
          {
            "kind": "image",
            "src": "/media/images/mey-game-screens-02-P32384.webp",
            "width": 1800,
            "height": 1013,
            "alt": "Mey Zomnia playable ad game screens 2"
          },
          {
            "kind": "image",
            "src": "/media/images/mey-playable-ad-url-Q32384.webp",
            "width": 1800,
            "height": 1013,
            "alt": "Mey Zomnia playable ad URL showcase"
          }
        ]
      },
      {
        "type": "media",
        "item": {
          "kind": "image",
          "src": "/media/images/mey-playable-ad-board-cannes-U32395.webp",
          "width": 1800,
          "height": 1276,
          "alt": "Mey Bodywear Playable Ad Cannes case board"
        }
      }
    ],
    "team": [
      "Client: Mey bodywear",
      "Agency: Jung von Matt",
      "Creative Directors: Rico Noël",
      "Copywriter: Angélique Wages",
      "Art Director: Boreum Kim",
      "Account Manager: Verena Vogt",
      "Production: In-house",
      "Year: 2020"
    ],
    "results": "German Digital Awards Winner 2020",
    "year": "2020"
  },
  {
    "slug": "genesis",
    "category": "TV & Digital Films",
    "client": "Genesis",
    "headline": "THE MORNING OF LIFE",
    "seoTitle": "Genesis The Morning of Life / Angélique Wages",
    "seoDescription": "UK & Korea TV campaign for Hyundai Genesis G70 directed by Adam Berg, agency Jung von Matt. Copywriting by Angélique Wages.",
    "ogImage": "/media/images/capture-decran-2026-11-13-a-12-44-17-X32282.webp",
    "copy": [
      "If you’re in your early 20s, you’re still in the morning of your life span.",
      "That time when everything is just beginning to happen.",
      "Your day is just being born. Seize it fully."
    ],
    "blocks": [
      {
        "type": "media",
        "item": {
          "kind": "embed",
          "url": "https://player.vimeo.com/video/368450566?h=c1b5812e38",
          "title": "Genesis G70 The Morning of Life TV campaign",
          "aspect": "16/9"
        },
        "caption": "UK & Korea TV Campaign"
      }
    ],
    "team": [
      "Client: Hyundai Genesis",
      "Agency: Jung von Matt",
      "Creative Directors: Matthias Hess / Rico Noel",
      "Copywriter: Angélique Wages",
      "Art Director: Boreum Kim",
      "Account Manager: Thien An Nguyen",
      "Production: Anorak",
      "Director: Adam Berg",
      "Year: 2017"
    ],
    "year": "2017"
  },
  {
    "slug": "sonic",
    "category": "TV & Digital Films",
    "client": "McDonald’s",
    "headline": "SONIC SUPERCHARGE",
    "seoTitle": "McDonald’s Sonic Supercharge / Angélique Wages",
    "seoDescription": "Worldwide digital film for McDonald's Happy Meal x Sonic by TBWA Paris, directed by Ged Wright. Copywriting by Angélique Wages.",
    "ogImage": "/media/images/capture-decran-2026-11-13-a-13-51-01-W32282.webp",
    "copy": [
      "The Sonic / Shadow rivalry continues.",
      "This time, it supercharges your Happy Meal in a digital worldwide film.",
      "Leaving your hungry to know more about the new Sonic movie."
    ],
    "blocks": [
      {
        "type": "media",
        "item": {
          "kind": "video",
          "src": "/media/videos/film-sonic-hm-2024-us-30s-O32331.mp4",
          "poster": "/media/videos/film-sonic-hm-2024-us-30s-O32331-poster.webp",
          "width": 1280,
          "height": 720,
          "alt": "McDonald's Happy Meal Sonic Supercharge 30s film"
        }
      }
    ],
    "team": [
      "Client: McDonald’s",
      "Agency: TBWA",
      "Creative Director: Remi Jamin",
      "Copywriter: Angélique Wages",
      "Art Director: Thomas Grandperret",
      "Account Manager: Marie Renoullin",
      "Production: TBWA/Else",
      "Director: Ged Wright",
      "Year: 2024"
    ],
    "year": "2024"
  },
  {
    "slug": "mcdo-x-panini",
    "category": "TV & Digital Films",
    "client": "McDonald’s",
    "headline": "SPORTS ARE IN THE CARDS",
    "seoTitle": "McDonald’s x Panini Sports Are In The Cards / Angélique Wages",
    "seoDescription": "Worldwide digital film for McDonald's Happy Meal x Panini by TBWA Paris, directed by Romain Quirot. Copywriting by Angélique Wages.",
    "ogImage": "/media/videos/hm-24-panini-hero-content-tvc-20s-16-9-eu-zoom-va-2-1-G32332-poster.webp",
    "copy": [
      "The interest for a certain sport often starts growing when you’re young.",
      "It might well be linked to a Panini collection.",
      "And whether you like it or not, many sporty kids end up enjoying Happy Meals together as a tradition."
    ],
    "blocks": [
      {
        "type": "media",
        "item": {
          "kind": "video",
          "src": "/media/videos/hm-24-panini-hero-content-tvc-20s-16-9-eu-zoom-va-2-1-G32332.mp4",
          "poster": "/media/videos/hm-24-panini-hero-content-tvc-20s-16-9-eu-zoom-va-2-1-G32332-poster.webp",
          "width": 1280,
          "height": 720,
          "alt": "McDonald's x Panini Sports Are In The Cards 20s film"
        },
        "caption": "Digital Worldwide Film"
      }
    ],
    "team": [
      "Client: McDonald’s",
      "Agency: TBWA",
      "Creative Director: Remi Jamin",
      "Copywriter: Angélique Wages",
      "Art Director: Thomas Grandperret",
      "Account Manager: Marie Renoullin",
      "Production: TBWA/Else",
      "Director: Romain Quirot"
    ],
    "year": "2024"
  },
  {
    "slug": "free-the-lion",
    "category": "Reactive + Proactive",
    "client": "Omnicom for the Peugeot Engine (OPEn)",
    "headline": "FREE THE LION",
    "seoTitle": "OPEn / Peugeot Free The Lion / Angélique Wages",
    "seoDescription": "Reactive LinkedIn farewell video by OPEn / TBWA Paris for the Peugeot account. Copywriting by Angélique Wages.",
    "ogImage": "/media/og/free-the-lion.jpg",
    "copy": [
      "For three years, OPEn was the agency fully dedicated to Peugeot.",
      "Then we lost the account.",
      "But we couldn’t let it go without a small farewell video. Posted on our LinkedIn."
    ],
    "blocks": [
      {
        "type": "media",
        "item": {
          "kind": "video",
          "src": "/media/videos/free-the-lion-7-H32332.mp4",
          "poster": "/media/videos/free-the-lion-7-H32332-poster.webp",
          "width": 1280,
          "height": 720,
          "alt": "OPEn Free The Lion farewell video"
        }
      }
    ],
    "team": [
      "Client: Peugeot",
      "Agency: TBWA",
      "Creative Directors: Remi Jamin",
      "Copywriter: Angélique Wages",
      "Art Director: Thomas Grandperret",
      "Social Media Manager: Arnaud Gaidon",
      "Production: Wassup",
      "Year: 2023"
    ],
    "year": "2023"
  },
  {
    "slug": "dear-bees",
    "category": "Reactive + Proactive",
    "client": "Edeka",
    "headline": "THE BEE BOARD",
    "seoTitle": "Edeka The Bee Board / Angélique Wages",
    "seoDescription": "Proactive outdoor campaign for Edeka by Jung von Matt: billboards written with bee food to feed endangered bees. Copywriting by Angélique Wages.",
    "ogImage": "/media/images/bee-01-1-1-T32384.webp",
    "copy": [
      "Bees are endangered.",
      "We realized Edeka already sells all necessary ingredients to create bee food.",
      "So we created billboards literally made for bees, written with bee food."
    ],
    "blocks": [
      {
        "type": "justify",
        "items": [
          {
            "kind": "image",
            "src": "/media/images/bee02-V32384.webp",
            "width": 1800,
            "height": 1080,
            "alt": "Edeka The Bee Board outdoor campaign 1"
          },
          {
            "kind": "image",
            "src": "/media/images/bee-01-1-1-T32384.webp",
            "width": 1800,
            "height": 1080,
            "alt": "Edeka The Bee Board outdoor campaign 2"
          },
          {
            "kind": "image",
            "src": "/media/images/bee03-Y32384.webp",
            "width": 1800,
            "height": 1080,
            "alt": "Edeka The Bee Board outdoor campaign 3"
          }
        ]
      }
    ],
    "team": [
      "Client: Edeka",
      "Agency: Jung von Matt",
      "Creative Directors: Matthias Hess",
      "Copywriter: Angélique Wages",
      "Art Director: Boreum Kim",
      "Year: 2017"
    ],
    "year": "2017"
  },
  {
    "slug": "nissan",
    "category": "Social Media Content",
    "client": "Nissan",
    "headline": "TOKYO THRILL",
    "seoTitle": "Nissan Ariya Tokyo Thrill / Angélique Wages",
    "seoDescription": "Social-first content series shot in Tokyo for Nissan Ariya by TBWA Paris. Concept and copywriting by Angélique Wages.",
    "ogImage": "/media/images/capture-decran-2026-11-13-a-14-13-57-S32283.webp",
    "copy": [
      "To emphasize de Japanese origin of Nissan and its Ariya,",
      "we organized a week-long shoot in Tokyo.",
      "Here is some of the content I created the concept for."
    ],
    "blocks": [
      {
        "type": "grid",
        "columns": 4,
        "gap": "calc(2.7 * var(--unit))",
        "items": [
          {
            "kind": "video",
            "src": "/media/videos/nissan-tokyo-wedontsay-W32346.mp4",
            "poster": "/media/videos/nissan-tokyo-wedontsay-W32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Nissan Tokyo Thrill - We Don't Say"
          },
          {
            "kind": "video",
            "src": "/media/videos/nissan-tokyo-throughmyeyes-D32346.mp4",
            "poster": "/media/videos/nissan-tokyo-throughmyeyes-D32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Nissan Tokyo Thrill - Through My Eyes"
          },
          {
            "kind": "video",
            "src": "/media/videos/nissan-tokyo-takeonme-C32346.mp4",
            "poster": "/media/videos/nissan-tokyo-takeonme-C32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Nissan Tokyo Thrill - Take On Me"
          },
          {
            "kind": "video",
            "src": "/media/videos/nissan-tokyo-yoursign-U32346.mp4",
            "poster": "/media/videos/nissan-tokyo-yoursign-U32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Nissan Tokyo Thrill - Your Sign"
          },
          {
            "kind": "video",
            "src": "/media/videos/nissan-tokyo-takealook-A32346.mp4",
            "poster": "/media/videos/nissan-tokyo-takealook-A32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Nissan Tokyo Thrill - Take A Look"
          },
          {
            "kind": "video",
            "src": "/media/videos/nissan-tokyo-stepintothethrill-W32346.mp4",
            "poster": "/media/videos/nissan-tokyo-stepintothethrill-W32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Nissan Tokyo Thrill - Step Into The Thrill"
          },
          {
            "kind": "video",
            "src": "/media/videos/nissan-tokyo-pimpampoom-M32346.mp4",
            "poster": "/media/videos/nissan-tokyo-pimpampoom-M32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Nissan Tokyo Thrill - Pim Pam Poom"
          },
          {
            "kind": "video",
            "src": "/media/videos/nissan-tokyo-360-U32346.mp4",
            "poster": "/media/videos/nissan-tokyo-360-U32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Nissan Tokyo Thrill - 360"
          },
          {
            "kind": "video",
            "src": "/media/videos/nissan-tokyo-antiyu-L32346.mp4",
            "poster": "/media/videos/nissan-tokyo-antiyu-L32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Nissan Tokyo Thrill - Antiyu"
          },
          {
            "kind": "video",
            "src": "/media/videos/nissan-tokyo-destinationzen-C32346.mp4",
            "poster": "/media/videos/nissan-tokyo-destinationzen-C32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Nissan Tokyo Thrill - Destination Zen"
          },
          {
            "kind": "video",
            "src": "/media/videos/nissan-tokyo-gatcha-P32346.mp4",
            "poster": "/media/videos/nissan-tokyo-gatcha-P32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Nissan Tokyo Thrill - Gatcha"
          },
          {
            "kind": "video",
            "src": "/media/videos/nissan-tokyo-nextstation-J32346.mp4",
            "poster": "/media/videos/nissan-tokyo-nextstation-J32346-poster.webp",
            "width": 576,
            "height": 1024,
            "alt": "Nissan Tokyo Thrill - Next Station"
          }
        ]
      }
    ],
    "team": [
      "Client: Nissan",
      "Agency: TBWA",
      "Creative Directors: Remi Jamin",
      "Copywriter: Angélique Wages, Guillaume Gautier",
      "Art Director: Thomas Grandperret, François Vax",
      "Account Director: Lena Lieuvin",
      "Production: In-house"
    ]
  },
  {
    "slug": "bic",
    "category": "Social Media Content",
    "client": "BIC",
    "headline": "LIGHT UP THE FEED",
    "seoTitle": "BIC Light Up The Feed / Angélique Wages",
    "seoDescription": "Gen Z social media content and activations for BIC France and Germany at TBWA Paris. Copywriting by Angélique Wages.",
    "ogImage": "/media/og/bic.jpg",
    "copy": [
      "Memes, collabs, news... I develop ideas for the BIC accounts, both French and German.",
      "Together with an art director, we look for ideas that resonate accross Gen Z.",
      "And are relevant culturally."
    ],
    "blocks": [
      {
        "type": "grid",
        "columns": 3,
        "gap": "1rem",
        "caption": "Social Media Content & Activations",
        "items": [
          {
            "kind": "image",
            "src": "/media/images/img-9425-O32413.webp",
            "width": 750,
            "height": 1334,
            "alt": "BIC social media post 1",
            "frame": "4/5",
            "objectPosition": "50% 59.6%"
          },
          {
            "kind": "image",
            "src": "/media/images/img-9429-B32413.webp",
            "width": 750,
            "height": 1334,
            "alt": "BIC social media post 2",
            "frame": "4/5",
            "objectPosition": "50% 59.6%"
          },
          {
            "kind": "image",
            "src": "/media/images/img-9432-D32413.webp",
            "width": 750,
            "height": 1334,
            "alt": "BIC social media post 3",
            "frame": "4/5",
            "objectPosition": "50% 59.8%"
          },
          {
            "kind": "image",
            "src": "/media/images/img-9430-T32413.webp",
            "width": 750,
            "height": 1334,
            "alt": "BIC social media post 4",
            "frame": "4/5",
            "objectPosition": "50% 59.6%"
          },
          {
            "kind": "image",
            "src": "/media/images/img-9427-M32413.webp",
            "width": 750,
            "height": 1334,
            "alt": "BIC social media post 5",
            "frame": "4/5",
            "objectPosition": "50% 66.7%"
          },
          {
            "kind": "image",
            "src": "/media/images/img-9428-L32413.webp",
            "width": 750,
            "height": 1334,
            "alt": "BIC social media post 6",
            "frame": "4/5",
            "objectPosition": "50% 59.5%"
          }
        ]
      }
    ],
    "team": [
      "Client: BIC",
      "Agency: TBWA",
      "Creative Directors: Julien Gragnic",
      "Copywriter: Angélique Wages",
      "Art Director: Audren Breux",
      "Social Media Manager: Eliott Giry",
      "Account Director: Lucas Vallaud",
      "Production: In-house"
    ]
  }
];
