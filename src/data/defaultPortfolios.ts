import type { PortfolioStore } from '../types';
import { STANDARD_CLIENT_TEMPLATES } from './clientTemplates';

export const MOTIONSITES_CATEGORIES = [
  'All',
  'Food & drink',
  'Portfolios',
  'Stores & fashion',
  'Cars & industry',
  '3D & interactive',
  'Travel & hotels',
  'Agency & creative',
  'AI products',
  'Real estate',
  'SaaS & tech',
  'Finance & crypto',
  'Health & wellness',
  'Landing pages',
  'Hero sections',
  'Sections',
];

export const DEFAULT_PORTFOLIO_STORE: PortfolioStore = {
  defaultClient: 'designer-job',
  portfolios: {
    ...STANDARD_CLIENT_TEMPLATES,
    'motionsites-raw': {
      clientSlug: 'motionsites-raw',
      templateLabel: '参考原站 · motionsites.ai 1:1 复刻',
      goalType: 'motionsites-clone',
      theme: 'motion-dark',
      name: 'motionsites',
      logoUrl: 'https://motionsites.ai/assets/motionsites-logo-D88wrm0L.png',
      badge: 'Motion Design Showcase',
      heroTitle: 'Cyber Monday',
      heroTitleLine2: '50% off',
      heroSubtitle: 'Unlimited Prompts, Unlimited Access',
      ctaText: 'Go Unlimited →',
      showPromoBanner: true,
      categories: MOTIONSITES_CATEGORIES.slice(1),
      projects: [
        {
          id: 'ms-1',
          slug: 'smoothie-slider',
          title: 'Smoothie Slider',
          category: 'Food & Drink',
          filterTags: ['Food & drink', 'Stores & fashion', 'Hero sections'],
          aspectRatio: '1.793 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261117_061855_3cc0b3cc-0cea-4370-a06e-1cb37e2b5898.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/blendy-smoothie-slider.mp4',
          buttonType: 'copy',
          likes: 184,
          featured: true,
          promptText:
            'Build an interactive split-screen smoothie slider hero for Blendy with vibrant Kiwi, Banana, and Berry color transitions, floating fruit slices, and oversized kinetic white typography.',
        },
        {
          id: 'ms-2',
          slug: 'villa-tour',
          title: 'Villa Tour',
          category: 'Real Estate',
          filterTags: ['Real estate', 'Travel & hotels', '3D & interactive'],
          aspectRatio: '1.778 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_053351_dd239da1-0857-4b07-9fb3-b21355007857.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/fjordlund-villa-tour.mp4',
          buttonType: 'crown',
          likes: 246,
          featured: true,
          promptText:
            'Create a Nordic fjord luxury villa tour website with smooth camera transitions and glassmorphism property detail overlays.',
        },
        {
          id: 'ms-3',
          slug: 'outfit-carousel',
          title: 'Outfit Carousel',
          category: 'Ecommerce',
          filterTags: ['Stores & fashion', 'Hero sections'],
          aspectRatio: '1.793 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261105_051536_4f458170-47a1-440e-a08c-8ed434394ce8.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/try-the-look-hero.mp4',
          buttonType: 'copy',
          likes: 162,
          featured: true,
          promptText:
            'Design a minimalist white fashion ecommerce lookbook carousel ("Try the Look.") with horizontal model transitions and synchronized item add-to-bag sidebar.',
        },
        {
          id: 'ms-4',
          slug: 'card-tunnel',
          title: 'Card Tunnel',
          category: 'Portfolio',
          filterTags: ['Portfolios', '3D & interactive', 'Agency & creative'],
          aspectRatio: '1.778 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261124_023838_87ec9dea-8339-459d-833c-03d1a7fd252b.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/card-tunnel-portfolio.mp4',
          buttonType: 'crown',
          likes: 319,
          featured: true,
          promptText:
            'Create a 3D curved card tunnel portfolio gallery with scroll-driven perspective rotation and warm gallery spotlighting.',
        },
        {
          id: 'ms-5',
          slug: 'record-wall',
          title: 'Record Wall',
          category: 'Music',
          filterTags: ['3D & interactive', 'Agency & creative', 'Sections'],
          aspectRatio: '1.793 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_092934_08d06e4e-8fab-42dc-b6e3-ab5581e20909.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/record-wall.mp4',
          buttonType: 'copy',
          likes: 94,
          featured: true,
          promptText:
            'Build an interactive vinyl record wall showcase with tactile sleeve hover previews and smooth audio-visual transitions.',
        },
        {
          id: 'ms-6',
          slug: '3d-jack-portfolio-hero',
          title: '3D Portfolio',
          category: 'Portfolio',
          filterTags: ['Portfolios', '3D & interactive', 'Hero sections'],
          aspectRatio: '4 / 3',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260715_020402_14047c8b-e116-4ac5-bc7d-1ab18d18a358.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/uploaded/jackportofplio.mp4',
          buttonType: 'copy',
          likes: 412,
          featured: true,
          promptText:
            'Create a multi-card 3D interactive designer portfolio hero with parallax bento columns and smooth depth transitions.',
        },
        {
          id: 'ms-7',
          slug: 'crane-lift',
          title: 'Crane Lift',
          category: 'Construction',
          filterTags: ['Cars & industry', 'Real estate', 'Hero sections'],
          aspectRatio: '1.778 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261129_111954_8b4d9f54-0b76-48d4-a2f2-8c63346256fd.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/orsa-stoneworks.mp4',
          buttonType: 'crown',
          likes: 138,
          featured: true,
          promptText:
            'Design a clean architectural construction hero featuring a scroll-synchronized crane hook lifting stone modules.',
        },
        {
          id: 'ms-8',
          slug: 'fernhollow',
          title: 'Flower Valley',
          category: '3D',
          filterTags: ['3D & interactive', 'Hero sections'],
          aspectRatio: '1.793 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261103_061637_11907771-15ce-494b-81a4-9051861d6ce5.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/fernhollow.mp4',
          buttonType: 'copy',
          likes: 275,
          featured: true,
          promptText:
            'Create an atmospheric 3D botanical valley hero ("Grown, not built") with glowing floating particles and high-contrast editorial serif typography.',
        },
        {
          id: 'ms-9',
          slug: 'cabin-tour',
          title: 'Cabin Tour',
          category: 'Real Estate',
          filterTags: ['Real estate', 'Travel & hotels', '3D & interactive'],
          aspectRatio: '1.778 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_040206_1ac48dbb-cb64-4225-bf6a-c54e85b4e467.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/deepfrost-hero.mp4',
          buttonType: 'crown',
          likes: 189,
          featured: false,
          promptText:
            'Build an immersive alpine cabin interior tour hero overlooking snow-covered mountains through floor-to-ceiling timber windows.',
        },
        {
          id: 'ms-10',
          slug: 'protein-bars',
          title: 'Protein Bars',
          category: 'Food',
          filterTags: ['Food & drink', 'Stores & fashion', 'Health & wellness'],
          aspectRatio: '1.793 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261116_165100_f97e5fa9-4f9f-418c-96aa-c5eb4869baa7.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/protein-bars.mp4',
          buttonType: 'copy',
          likes: 147,
          featured: false,
          promptText:
            'Create a bold DTC protein bar product showcase with dynamic packaging flips and flavor color transitions.',
        },
        {
          id: 'ms-11',
          slug: 'noodle-twirl',
          title: 'Noodle Twirl',
          category: 'Restaurant',
          filterTags: ['Food & drink', 'Hero sections'],
          aspectRatio: '1.793 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261117_063019_a299815e-08d0-4a50-b049-3530fc5c4c8d.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/noodle-twirl.mp4',
          buttonType: 'crown',
          likes: 203,
          featured: false,
          promptText:
            'Design an appetizing modern ramen & noodle restaurant hero with interactive scroll-driven chopstick twirl motion.',
        },
        {
          id: 'ms-12',
          slug: 'forge-gate',
          title: 'Forge Gate',
          category: 'Storytelling',
          filterTags: ['3D & interactive', 'Agency & creative'],
          aspectRatio: '1.778 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_073929_93933843-ae25-4c0a-94d4-cb5f62403bf5.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/sanctum-gate-scroll.mp4',
          buttonType: 'copy',
          likes: 231,
          featured: false,
          promptText:
            'Create a cinematic scroll-driven monumental gate reveal for an interactive fantasy storytelling website.',
        },
        {
          id: 'ms-13',
          slug: 'dark-portfolio',
          title: 'Dark Portfolio',
          category: 'Portfolio',
          filterTags: ['Portfolios', 'Agency & creative', 'Landing pages'],
          aspectRatio: '1.793 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261111_235702_96657831-077d-468a-8da9-2a2e27cc18bb.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/dark-portfolio.mp4',
          buttonType: 'crown',
          likes: 294,
          featured: true,
          promptText:
            'Build a sleek dark-mode creative director portfolio with smooth case-study hover previews and editorial grid typography.',
        },
        {
          id: 'ms-14',
          slug: 'cookie-tin',
          title: 'Cookie Tin',
          category: 'Food & Drink',
          filterTags: ['Food & drink', 'Stores & fashion'],
          aspectRatio: '1.778 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261128_121254_07be3762-1c4c-4662-8153-7ceabed30cc2.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/cookie-tin-scroll.mp4',
          buttonType: 'copy',
          likes: 118,
          featured: false,
          promptText:
            'Design a tactile artisan bakery ecommerce hero where scrolling opens a vintage metal cookie tin to reveal assorted pastries.',
        },
        {
          id: 'ms-15',
          slug: 'zenith-realty-landing',
          title: 'Zenith Realty',
          category: 'Landing Page',
          filterTags: ['Real estate', 'Landing pages'],
          aspectRatio: '0.484 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261126_074437_58025dea-f5ce-4b2f-9554-a9541aa11e64.png&w=1440&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/zenith-realty-landing.mp4',
          buttonType: 'crown',
          likes: 176,
          featured: false,
          promptText:
            'Create a full-page luxury real estate landing page with architectural showcase sections, stats counters, and smooth scroll reveals.',
        },
        {
          id: 'ms-16',
          slug: 'vasari-vhs-hero',
          title: 'Shelf Hero',
          category: 'Portfolio',
          filterTags: ['Portfolios', '3D & interactive', 'Agency & creative'],
          aspectRatio: '1.49 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_012401_8f947ed0-7b82-47d6-bdcd-b1ce1af0bf5f.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/vasari-vhs-hero.mp4',
          buttonType: 'copy',
          likes: 258,
          featured: true,
          promptText:
            'Build an interactive 3D physical archive shelf portfolio where each spine pulls out to preview film & design case studies.',
        },
        {
          id: 'ms-17',
          slug: 'loops-virtual-store',
          title: 'Loops Virtual Store',
          category: '3D Store',
          filterTags: ['Stores & fashion', '3D & interactive'],
          aspectRatio: '1.49 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261024_010948_048422f0-152e-4f66-8f6e-88dd6aca7d9d.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/loops-virtual-store.mp4',
          buttonType: 'crown',
          likes: 211,
          featured: false,
          promptText:
            'Create an interactive 3D spatial retail store experience with clickable product pedestals and smooth camera navigation.',
        },
        {
          id: 'ms-18',
          slug: 'print-gallery',
          title: 'Print Gallery',
          category: 'E-commerce',
          filterTags: ['Stores & fashion', 'Portfolios', '3D & interactive'],
          aspectRatio: '1.793 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261120_092118_e87bf2ac-38dd-413e-a9ed-17ba8a940916.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/zestwell-citrus-season.mp4',
          buttonType: 'copy',
          likes: 169,
          featured: false,
          promptText:
            'Design a bright curved 3D art print gallery storefront ("Citrus Season") with framed wall posters and smooth perspective walkthrough.',
        },
        {
          id: 'ms-19',
          slug: 'headphones',
          title: 'Headphones',
          category: 'Product',
          filterTags: ['Cars & industry', 'Stores & fashion', '3D & interactive'],
          aspectRatio: '1.778 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261128_130015_7614ebd9-61ba-4af2-96ce-cd238d7db61e.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/orvel-liquid-scroll.mp4',
          buttonType: 'crown',
          likes: 287,
          featured: true,
          promptText:
            'Build an industrial-grade flagship headphones product launch page with 3D exploded hardware scroll animations.',
        },
        {
          id: 'ms-20',
          slug: 'infinity-zoom',
          title: 'Infinity Zoom',
          category: 'Real Estate',
          filterTags: ['Real estate', '3D & interactive', 'Hero sections'],
          aspectRatio: '1.793 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_113059_1bff8148-3ed1-4ace-a264-44e365ac3d4e.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/infinity-zoom.mp4',
          buttonType: 'copy',
          likes: 334,
          featured: true,
          promptText:
            'Create a continuous scroll-driven infinity zoom transition passing seamlessly through architectural frames.',
        },
        {
          id: 'ms-21',
          slug: 'particle-self',
          title: 'Particle Self',
          category: 'Scroll-Driven 3D',
          filterTags: ['3D & interactive', 'Portfolios', 'AI products'],
          aspectRatio: '1.686 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261022_044718_d7559ffb-718c-4fc8-a360-4e025c44cca7.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/oraciteslArea.mp4',
          buttonType: 'crown',
          likes: 265,
          featured: false,
          promptText:
            'Build a WebGL point-cloud particle silhouette hero that morphs smoothly as the user scrolls down the page.',
        },
        {
          id: 'ms-22',
          slug: 'moss-island',
          title: 'Moss Island',
          category: 'SaaS',
          filterTags: ['SaaS & tech', '3D & interactive', 'Landing pages'],
          aspectRatio: '1.793 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_032528_99eb9a00-a553-40b6-8b97-017e918971c6.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/mossline-hero.mp4',
          buttonType: 'copy',
          likes: 192,
          featured: false,
          promptText:
            'Design an organic climate-tech SaaS hero centered around a floating 3D moss island ecosystem and clean metric cards.',
        },
        {
          id: 'ms-23',
          slug: 'ai-philosophy',
          title: 'AI Philosophy',
          category: 'AI',
          filterTags: ['AI products', 'SaaS & tech', 'Landing pages'],
          aspectRatio: '1.793 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261118_072457_78e8d2d5-d491-4473-9d48-e4bcafbfe9ca.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/logios-hero.mp4',
          buttonType: 'crown',
          likes: 224,
          featured: true,
          promptText:
            'Create a research-grade AI lab landing page blending classical philosophical engraving aesthetics with modern neural UI.',
        },
        {
          id: 'ms-24',
          slug: 'style-studio',
          title: 'Style Studio',
          category: 'Ecommerce',
          filterTags: ['Stores & fashion', 'AI products', 'Hero sections'],
          aspectRatio: '1.793 / 1',
          posterUrl:
            'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_042122_cf936edb-b3fe-4c16-9376-65d04123b24e.png&w=1280&q=85',
          videoUrl:
            'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/style-studio-hero.mp4',
          buttonType: 'copy',
          likes: 178,
          featured: false,
          promptText:
            'Design an interactive virtual styling studio hero with instant outfit swapping and editorial split-grid transitions.',
        },
      ],
    },
  },
};
