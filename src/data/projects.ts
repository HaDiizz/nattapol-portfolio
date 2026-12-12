import devtoolkitLightImg from '../assets/projects/devtoolkit-light.png';
import devtoolkitDarkImg from '../assets/projects/devtoolkit-dark.png';
import hashbarLightImg from '../assets/projects/hashbar-light.png';
import hashbarDarkImg from '../assets/projects/hashbar-dark.png';
import woopifyLightImg from '../assets/projects/woopify-light.png';
import woopifyDarkImg from '../assets/projects/woopify-dark.png';
import mewraLightImg from '../assets/projects/mewra-light.png';
import mewraDarkImg from '../assets/projects/mewra-dark.png';
import moondiLightImg from '../assets/projects/moondi-light.png';
import moondiDarkImg from '../assets/projects/moondi-dark.png';
import aetherLightImg from '../assets/projects/aether-light.png';
import aetherDarkImg from '../assets/projects/aether-dark.png';
import slippyLightImg from '../assets/projects/slippy-light.png';
import slippyDarkImg from '../assets/projects/slippy-dark.png';

export const sideProjects = [
  {
    id: 'mewra',
    name: 'Mewra',
    tagline: 'AI-Powered Productivity & App Usage Tracker',
    description:
      'A comprehensive productivity and app usage tracking system with customizable goals, daily task lists summarized by AI insights, overtime (OT) recording, and interactive iOS/macOS widgets for quick glance metrics.',
    url: 'https://mewra.app',
    github: null,
    tags: [
      'iOS',
      'SwiftUI',
      'WidgetKit',
      'Device Activity API',
      'Core Data',
      'OpenAI API',
      'Swift',
    ],
    status: 'live',
    image: {
      light: mewraLightImg,
      dark: mewraDarkImg,
    },
  },
  {
    id: 'moondi',
    name: 'Moondi',
    tagline: 'Self-Hosted Bitkub Crypto Portfolio Dashboard',
    description:
      'A quiet, self-hosted, read-only crypto portfolio dashboard for Bitkub accounts. Keeps exchange credentials secure within your Cloudflare account, featuring automated balance snapshots, THB portfolio valuation, P&L analysis, and PWA push notifications.',
    url: 'https://moondi.mewra.app',
    github: 'https://github.com/gridnotch/moondi',
    tags: [
      'React',
      'TypeScript',
      'Vite',
      'Hono',
      'Cloudflare Workers',
      'Cloudflare D1',
      'Cloudflare KV',
      'PWA',
      'Bitkub API',
    ],
    status: 'live',
    image: {
      light: moondiLightImg,
      dark: moondiDarkImg,
    },
  },
  {
    id: 'hashbar',
    name: 'Hashbar',
    tagline: 'macOS Menu Bar & Notch Crypto Portfolio Tracker',
    description:
      'A client-only native macOS menu bar and Liquid Glass notch overlay app that aggregates Bitkub, Binance Spot, and Binance Futures (USDⓈ-M) balances into one THB total. Built purely on Apple SDKs with macOS Keychain storage and privacy mode.',
    url: null,
    github: null,
    tags: [
      'macOS',
      'SwiftUI',
      'CryptoKit',
      'Keychain',
      'Bitkub API',
      'Binance API',
    ],
    status: 'live',
    image: {
      light: hashbarLightImg,
      dark: hashbarDarkImg,
    },
  },
  {
    id: 'aether',
    name: 'Aether',
    tagline: 'Dynamic Weather Wallpaper & Cozy Cabin Desktop App',
    description:
      'A native macOS and Windows animated weather wallpaper app built with Rust and WebKit. Syncs live weather, sun elevation, and seasonal themes to procedural sky and interactive cozy cabin scenes, with desktop HUD widgets, ambient soundscapes, and a focus timer.',
    url: null,
    github: null,
    tags: ['Rust', 'WebKit', 'macOS', 'Windows', 'AppKit', 'Procedural UI'],
    status: 'live',
    image: {
      light: aetherLightImg,
      dark: aetherDarkImg,
    },
  },
  {
    id: 'slippy',
    name: 'Slippy',
    tagline: 'AI-Powered Family Expense Tracker via LINE & LIFF',
    description:
      'A multi-tenant family expense tracker built around a LINE Official Account and React LIFF dashboard. Parses Thai text, bank slips, and voice messages with Gemini AI, featuring cycle-based budgets, category insights, AI monthly reports, and iOS Shortcut uploads.',
    url: null,
    github: null,
    tags: [
      'React',
      'TypeScript',
      'Hono',
      'Cloudflare Workers',
      'Cloudflare D1',
      'Cloudflare R2',
      'LINE LIFF',
      'Gemini AI',
    ],
    status: 'live',
    image: {
      light: slippyLightImg,
      dark: slippyDarkImg,
    },
  },
  {
    id: 'next-devtoolkit',
    name: 'Next Dev Toolkit',
    tagline: 'A curated toolkit for Next.js developers',
    description:
      'A utility hub for Next.js developers — code snippets, config templates, and workflow tools to accelerate development.',
    url: 'https://next-devtoolkit.vercel.app/',
    github: 'https://github.com/HaDiizz/next-devtoolkit',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    status: 'live',
    image: {
      light: devtoolkitLightImg,
      dark: devtoolkitDarkImg,
    },
  },
  {
    id: 'woopify',
    name: 'Woopify',
    tagline: 'Real-time communication platform',
    description:
      'A real-time web application featuring websockets and PWA capabilities. Provides customizable notification services, including scheduled alerts for weather reports, daily news digests, and custom API events.',
    url: 'https://woopify.vercel.app/',
    github: null,
    tags: [
      'Next.js',
      'Tailwind CSS',
      'Shadcn UI',
      'TypeScript',
      'Express',
      'Socket.io',
      'PWA',
      'Cloudflare Workers',
      'MongoDB',
    ],
    status: 'live',
    image: {
      light: woopifyLightImg,
      dark: woopifyDarkImg,
    },
  },
] as const;
