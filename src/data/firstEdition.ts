export interface FeImage {
  kind: 'image';
  src: string;
  alt: string;
}

export interface FeVideo {
  kind: 'video';
  src: string;
  poster: string;
  alt: string;
  autoplay?: boolean;
  align?: 'full' | 'center' | 'left' | 'right';
}

export interface FeEmbed {
  kind: 'embed';
  url: string;
  title: string;
}

export type FeBlock =
  | { type: 'media'; label?: string; item: FeImage | FeVideo | FeEmbed }
  | { type: 'grid'; label?: string; hr?: boolean; columns: number; mobileCols?: number; gap?: string; items: (FeImage | FeVideo)[] }
  | { type: 'note'; align?: 'left' | 'right'; text: string };

export interface FeProject {
  slug: string;
  caption: string;
  thumb: string;
  headline: string;
  client: string;
  paragraphs: string[];
  agency: string;
  extraVideo?: FeVideo;
  blocks: FeBlock[];
}

export const firstEditionProjects: FeProject[] = [
  {
    slug: 'the-love-label',
    caption: '1. The love label x MINI',
    thumb: '/media/first-edition/thumb-mini.webp',
    headline: 'THE LOVE LABEL',
    client: 'MINI',
    paragraphs: [
      "In June 2022, a new French law required all car ads to bear CO2 emission levels. It's ugly and annoying... unless you make it look like a flag 🌈",
      'For Pride month, we decided to upgrade the label by adding two colors - transforming it into the Love Label. This made MINI’s promise come to life: BIG LOVE FOR DIVERSITY.',
      'We updated all digital visuals and flooded our Instagram with the Love Label, even hacking our competitors’ posts.',
    ],
    agency: 'Agency: Media.Monks Paris',
    extraVideo: {
      kind: 'video',
      src: '/media/first-edition/mini-love-label-gif.mp4',
      poster: '/media/first-edition/mini-love-label-gif-poster.webp',
      alt: 'MINI Love Label animated badge',
      autoplay: true,
      align: 'left',
    },
    blocks: [
      {
        type: 'grid',
        columns: 2,
        gap: '0.75rem',
        items: [
          { kind: 'image', src: '/media/images/mini-love-label-1a-en-N32346.webp', alt: 'MINI Love Label EN 1' },
          { kind: 'image', src: '/media/images/mini-love-label-3-fr-J32346.webp', alt: 'MINI Love Label FR 1' },
          { kind: 'image', src: '/media/first-edition/mini-ig-fr.webp', alt: 'MINI Love Label Instagram FR' },
          { kind: 'image', src: '/media/images/mini-love-label-7-cover-R32346.webp', alt: 'MINI Love Label cover' },
          { kind: 'image', src: '/media/images/mini-love-label-2a-en-L32346.webp', alt: 'MINI Love Label EN 2' },
          { kind: 'image', src: '/media/images/mini-love-label-4-fr-L32346.webp', alt: 'MINI Love Label FR 2' },
        ],
      },
      {
        type: 'grid',
        hr: true,
        label: 'We even invited competitors to do the same!',
        columns: 7,
        mobileCols: 2,
        gap: '0.4rem',
        items: [
          { kind: 'image', src: '/media/images/img-9234-N32346.webp', alt: 'MINI Instagram Story 1' },
          { kind: 'image', src: '/media/images/img-9236-A32346.webp', alt: 'MINI Instagram Story 2' },
          { kind: 'image', src: '/media/images/img-9237-E32346.webp', alt: 'MINI Instagram Story 3' },
          { kind: 'image', src: '/media/images/img-9239-H32346.webp', alt: 'MINI Instagram Story 4' },
          { kind: 'image', src: '/media/images/img-9240-O32346.webp', alt: 'MINI Instagram Story 5' },
          { kind: 'image', src: '/media/images/img-9241-A32346.webp', alt: 'MINI Instagram Story 6' },
          { kind: 'image', src: '/media/images/img-9243-L32346.webp', alt: 'MINI Instagram Story 7' },
        ],
      },
      {
        type: 'grid',
        hr: true,
        columns: 3,
        gap: '2.5rem',
        items: [
          { kind: 'image', src: '/media/images/capture-decran-2022-07-24-a-15-18-05-W32346.webp', alt: 'MINI competitor reply 1' },
          { kind: 'image', src: '/media/images/capture-decran-2022-07-24-a-15-31-47-Z32346.webp', alt: 'MINI competitor reply 2' },
          { kind: 'image', src: '/media/images/capture-decran-2022-07-24-a-15-21-44-R32346.webp', alt: 'MINI competitor reply 3' },
        ],
      },
    ],
  },
  {
    slug: 'lego',
    caption: '2. 9X8 Gets Big x LEGO',
    thumb: '/media/first-edition/thumb-lego.webp',
    headline: '9X8 GETS BIG',
    client: 'Peugeot x Lego',
    paragraphs: [
      'For Christmas, we revealed an impressive photoshoot with Peugeot’s LEGO Technic hypercar, in collaboration with Swedish model maker and photographer Martin Palm. The idea: Bring the fun of the track home! With the Lego 9X8 looking larger than life in miniature decors. It indeed got so big, that it became the most popular posts on Peugeot’s IG with over 45 million views.',
    ],
    agency: 'Agency: OPEn / TBWA',
    blocks: [
      {
        type: 'grid',
        columns: 2,
        gap: '0.75rem',
        items: [
          { kind: 'image', src: '/media/first-edition/lego-cover.webp', alt: 'Peugeot 9X8 LEGO cover' },
          { kind: 'image', src: '/media/images/visual-2-photo-martin-palm-K32332.webp', alt: 'Peugeot 9X8 LEGO Martin Palm 2' },
          { kind: 'image', src: '/media/images/visual-1-photo-martin-palm-V32332.webp', alt: 'Peugeot 9X8 LEGO Martin Palm 1' },
          { kind: 'image', src: '/media/images/visual-3-photo-martin-palm-O32332.webp', alt: 'Peugeot 9X8 LEGO Martin Palm 3' },
        ],
      },
      {
        type: 'media',
        label: 'Behind the scenes:',
        item: {
          kind: 'embed',
          url: 'https://www.youtube-nocookie.com/embed/0LuWDlCw1J0',
          title: 'Peugeot x Lego - Gets Big',
        },
      },
      {
        type: 'grid',
        columns: 3,
        mobileCols: 2,
        gap: '0.35rem',
        items: [
          { kind: 'image', src: '/media/first-edition/lego-bts-1.webp', alt: 'Behind the scenes 1' },
          { kind: 'image', src: '/media/first-edition/lego-bts-2.webp', alt: 'Behind the scenes 2' },
          { kind: 'image', src: '/media/first-edition/lego-bts-3.webp', alt: 'Behind the scenes 3' },
          { kind: 'image', src: '/media/first-edition/lego-bts-4.webp', alt: 'Behind the scenes 4' },
          { kind: 'image', src: '/media/first-edition/lego-bts-5.webp', alt: 'Behind the scenes 5' },
          { kind: 'image', src: '/media/first-edition/lego-bts-6.webp', alt: 'Behind the scenes 6' },
          { kind: 'image', src: '/media/first-edition/lego-bts-7.webp', alt: 'Behind the scenes 7' },
          { kind: 'image', src: '/media/first-edition/lego-bts-8.webp', alt: 'Behind the scenes 8' },
          { kind: 'image', src: '/media/first-edition/lego-bts-9.webp', alt: 'Behind the scenes 9' },
        ],
      },
    ],
  },
  {
    slug: 'im-in-charge',
    caption: "3. I'm in charge x Hyundai",
    thumb: '/media/first-edition/thumb-ioniq.webp',
    headline: 'I’M IN CHARGE',
    client: 'Hyundai',
    paragraphs: [
      'We all have that one project we’re particularly proud of - that’s it for me. Not only did we launch a whole new brand for Hyundai, we also collaborated with celebrities like David de Rotschild or even fandom-heavy BTS. The idea? We can all have an impact on changing the world in our own way. By reducing our impact. Here’s our worldwide launch campaign for Hyundai’s electric brand IONIQ, a Clio Awards Shortlist 2021',
    ],
    agency: 'Agency: Jung von Matt',
    blocks: [
      {
        type: 'media',
        item: {
          kind: 'embed',
          url: 'https://player.vimeo.com/video/482052401?title=0&byline=0&portrait=0',
          title: "Hyundai IONIQ I'm in charge",
        },
      },
      {
        type: 'grid',
        label: 'Print & digital assets',
        columns: 2,
        gap: '0.75rem',
        items: [
          { kind: 'image', src: '/media/images/print-tomorrow-I32331.webp', alt: 'IONIQ print tomorrow' },
          { kind: 'image', src: '/media/first-edition/ioniq-print-2.webp', alt: 'IONIQ print campaign' },
        ],
      },
      {
        type: 'grid',
        columns: 3,
        gap: '1rem',
        items: [
          { kind: 'image', src: '/media/images/ioniq-assets-R32331.webp', alt: 'IONIQ animated assets 1' },
          { kind: 'image', src: '/media/images/ioniq-assets-2-C32331.webp', alt: 'IONIQ animated assets 2' },
          {
            kind: 'video',
            src: '/media/first-edition/ioniq-kv1-tomorrow.mp4',
            poster: '/media/first-edition/ioniq-kv1-tomorrow-poster.webp',
            alt: 'IONIQ Tomorrow motion asset',
            autoplay: true,
          },
        ],
      },
    ],
  },
  {
    slug: 'make-it-ez',
    caption: '4. Make it EZ x BIC',
    thumb: '/media/first-edition/thumb-bic.webp',
    headline: 'MAKE IT EZ',
    client: 'BIC',
    paragraphs: [
      'There is a certain satisfaction to lighting up candles, a bbq or a fire in the oldschool way: by using a stick, newspaper, another candle. Well, you know what’s even more satisfying? Lighting up all these without burning your fingers. For the BIC EZ Reach lighter, we imagined a whole ‘fake’ campaign that would hook people with their old school manners.',
    ],
    agency: 'Agency: TBWA Paris',
    blocks: [
      {
        type: 'media',
        label: 'In a 1st phase, we teased our new ‘fake’ products :',
        item: { kind: 'image', src: '/media/first-edition/bic-ez-tease.webp', alt: 'BIC EZ Reach teaser products' },
      },
      {
        type: 'media',
        label: 'Including a fake TikTok video:',
        item: {
          kind: 'video',
          src: '/media/first-edition/bic-ezreach.mp4',
          poster: '/media/first-edition/bic-ezreach-poster.webp',
          alt: 'BIC EZ Reach fake TikTok video',
          align: 'left',
        },
      },
      {
        type: 'media',
        label: 'Then we revealed our campaign in phase 2, also sending our fake packs to a pool of influencers:',
        item: {
          kind: 'video',
          src: '/media/first-edition/bic-ezreach-v2.mp4',
          poster: '/media/first-edition/bic-ezreach-v2-poster.webp',
          alt: 'BIC EZ Reach phase 2 reveal',
          autoplay: true,
          align: 'left',
        },
      },
    ],
  },
  {
    slug: 'sonic-3',
    caption: "5. Sonic v Shadow x McDonald's",
    thumb: '/media/first-edition/thumb-sonic.webp',
    headline: 'SONIC v. SHADOW',
    client: 'McDonald’s',
    paragraphs: [
      'How can we reflect the excitement and plot around the Sonic 3 movie? With a commercial that’s just as thrilling, featuring a race between Sonic and Shadow. Paramount loved the idea, and hopefully they weren’t the only ones.',
    ],
    agency: 'Agency: TBWA Paris',
    blocks: [
      {
        type: 'media',
        item: {
          kind: 'video',
          src: '/media/videos/film-sonic-hm-2024-us-30s-O32331.mp4',
          poster: '/media/videos/film-sonic-hm-2024-us-30s-O32331-poster.webp',
          alt: 'McDonald’s Sonic v. Shadow 30s film',
        },
      },
    ],
  },
  {
    slug: 'free-the-lion',
    caption: '6. Free the lion x OPEn',
    thumb: '/media/images/lioooon-M32269.webp',
    headline: 'FREE THE LION',
    client: 'OPEn',
    paragraphs: [
      'We couldn’t end three years as Peugeot’s advertising agency without paying a big homage. For our last post for Peugeot, we decided to pass on the caretaking of the lion, literally.',
    ],
    agency: 'Agency: OPEn / TBWA',
    blocks: [
      {
        type: 'media',
        item: {
          kind: 'video',
          src: '/media/videos/free-the-lion-7-H32332.mp4',
          poster: '/media/videos/free-the-lion-7-H32332-poster.webp',
          alt: 'OPEn Free the Lion farewell video',
          align: 'center',
        },
      },
    ],
  },
  {
    slug: '205-stories',
    caption: '7. 205 Stories x Peugeot',
    thumb: '/media/first-edition/thumb-205.webp',
    headline: '205 STORIES',
    client: 'Peugeot',
    paragraphs: [
      'Peugeot was celebrating the 40 years anniversary of its iconic 205 in 2023. A car that everyone has a story with, and a passion that still lives on today! We went to the big celebration in Sochaux and met some of the most passionate 205 drivers.',
    ],
    agency: 'Agency: OPEn / TBWA',
    blocks: [
      {
        type: 'media',
        item: {
          kind: 'video',
          src: '/media/videos/205-story-karolina-T32332.mp4',
          poster: '/media/videos/205-story-karolina-T32332-poster.webp',
          alt: 'Peugeot 205 Story Karolina',
          align: 'left',
        },
      },
      {
        type: 'media',
        item: {
          kind: 'video',
          src: '/media/videos/205stories-chris-X32332.mp4',
          poster: '/media/videos/205stories-chris-X32332-poster.webp',
          alt: 'Peugeot 205 Story Chris',
          align: 'center',
        },
      },
      {
        type: 'media',
        item: {
          kind: 'video',
          src: '/media/videos/205stories-franck-off-M32332.mp4',
          poster: '/media/videos/205stories-franck-off-M32332-poster.webp',
          alt: 'Peugeot 205 Story Franck',
          align: 'right',
        },
      },
      {
        type: 'note',
        align: 'right',
        text: 'And for the fun of it we released an extra bloopers video with creator Movie Cars Central.',
      },
    ],
  },
  {
    slug: 'born-to-rise',
    caption: '8. Born to rise x Genesis',
    thumb: '/media/first-edition/thumb-genesis.webp',
    headline: 'BORN TO RISE',
    client: 'Genesis',
    paragraphs: [
      'In Korea, a famous saying states that when you are in your twenties, you are still in the morning of your life. A theory relevant enough to make it the launch TVC of the luxury G70, even beyond Korea. Hitting the spot for our target group, while spreading the optimism of the morning.',
    ],
    agency: 'Agency: Jung von Matt',
    blocks: [
      {
        type: 'media',
        item: {
          kind: 'embed',
          url: 'https://player.vimeo.com/video/477819573?title=0&byline=0&portrait=0',
          title: 'Genesis G70 Born to Rise TVC',
        },
      },
    ],
  },
  {
    slug: 'ignite-a-passion',
    caption: "9. Ignite a passion x McDonald's",
    thumb: '/media/first-edition/thumb-panini.webp',
    headline: 'IGNITE A PASSION',
    client: 'McDonald’s',
    paragraphs: [
      'The passion for sports can start as early as childhood, that’s why when Panini Family collaborated with the Happy Meal, we decided to show the power of inspiration that these stickers could have.',
    ],
    agency: 'Agency: TBWA Paris',
    blocks: [
      {
        type: 'media',
        item: {
          kind: 'video',
          src: '/media/videos/hm-24-panini-hero-content-tvc-20s-16-9-eu-zoom-va-2-1-G32332.mp4',
          poster: '/media/videos/hm-24-panini-hero-content-tvc-20s-16-9-eu-zoom-va-2-1-G32332-poster.webp',
          alt: 'McDonald’s x Panini Ignite a Passion film',
        },
      },
    ],
  },
];
