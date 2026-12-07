// All of the site's copy lives here. Add a new object to `projects` and the
// Projects page picks it up automatically.

export const site = {
  name: 'Xyrus Babao',
  handle: 'xyrus',
  prompt: 'xyrus@paraparaumu: ~',
  role: 'Student, hardware tinkerer and software builder',
  age: 15,
  school: 'Paraparaumu College',
  location: 'Paraparaumu, New Zealand',
  timezone: 'Pacific/Auckland',
  hobbies: ['Robotics', '3D Printing', 'War Thunder'],
  marquee: [
    'ESP32',
    'LVGL',
    'C++',
    'React',
    'TypeScript',
    'HTML',
    'CSS',
    'SCSS',
    'JavaScript',
    'Python',
    'C#',
    'Bash',
    'Robotics',
    '3D Printing',
    'War Thunder',
  ],
}

export interface Project {
  slug: string
  title: string
  category: string
  year: string
  status: 'Active build' | 'In progress' | 'Complete'
  cover: string
  alt: string
  summary: string
  details?: string[]
  stack: string[]
  featured?: boolean
  tint: string
  imageCredit?: string
}

export const projects: Project[] = [
  {
    slug: 'tab5-rfhunter',
    title: 'tab5-rfhunter',
    category: 'Hardware + firmware',
    year: '2026',
    status: 'Active build',
    cover: '/images/rfhunter.webp',
    alt: 'Neon green map of New Zealand rendered from the tab5-rfhunter map tiles',
    summary:
      'A handheld wireless scanner on the M5Stack Tab5: Wi-Fi and Bluetooth LE discovery, GPS, and offline New Zealand map tiles on a neon-green LVGL dashboard.',
    details: [
      'ESP32-P4 firmware running alongside an ESP32-C6 Wi-Fi and BLE coprocessor.',
      'Offline map tiles on SD, centred on a live GPS fix, with NMEA parsing on the device.',
      'WiGLE-compatible CSV export for saved Wi-Fi and BLE sessions.',
      'A 1280 × 720 touch dashboard built in LVGL 9 and Roboto Mono.',
    ],
    stack: ['ESP32-P4', 'LVGL 9', 'C++', 'PlatformIO', 'GPS'],
    featured: true,
    tint: '#001008',
    imageCredit: 'OpenFreeMap © OpenMapTiles · Map data © OpenStreetMap contributors',
  },
  {
    slug: 'surge-sentinel',
    title: 'Surge Sentinel',
    category: 'Hardware + Python',
    year: '2024',
    status: 'Complete',
    cover: '/images/surge.webp',
    alt: 'Electronics board with a water pressure sensor and a laptop showing green graphs',
    summary:
      'A water pressure and depth monitor built on a JackBord, logging readings to MySQL and sending MQTT alerts when the water level crosses a threshold.',
    stack: ['Python', 'JackBord', 'MySQL', 'MQTT', 'Flask'],
    tint: '#03130a',
  },
  {
    slug: 'terminal-portfolio',
    title: 'Terminal Portfolio',
    category: 'Web',
    year: '2026',
    status: 'In progress',
    cover: '/images/matrix.webp',
    alt: 'Neon green matrix rain of characters on a black background',
    summary:
      'This site: a React and TypeScript portfolio with a custom matrix rain canvas, a terminal interface and a green-on-black design system.',
    stack: ['React', 'TypeScript', 'Canvas', 'Tailwind CSS'],
    tint: '#02140a',
  },
]

export interface Language {
  name: string
  blurb: string
  snippet: string
  uses: string[]
}

export const languages: Language[] = [
  {
    name: 'HTML',
    blurb:
      'Where every page starts. I use semantic elements so the structure still makes sense before the stylesheet shows up.',
    snippet: '<main class="build">…</main>',
    uses: ['Semantic markup', 'Accessible forms', 'Page structure'],
  },
  {
    name: 'CSS',
    blurb:
      'The layer that makes it look deliberate: layout, spacing, colour and the small transitions that make a page feel alive.',
    snippet: '.terminal { color: #39ff14; }',
    uses: ['Flexbox + Grid', 'Responsive layout', 'Custom properties'],
  },
  {
    name: 'SCSS',
    blurb:
      'CSS with variables, nesting and mixins. I use it to keep larger stylesheets from turning into a pile of repeated selectors.',
    snippet: '$accent: #39ff14; .card { color: $accent; }',
    uses: ['Variables + nesting', 'Mixins', 'Compiles to CSS'],
  },
  {
    name: 'JavaScript',
    blurb:
      'The part that makes a page do something — updating the DOM, fetching data and drawing on a canvas.',
    snippet: "document.querySelector('.build')",
    uses: ['DOM + events', 'fetch + JSON', 'Canvas'],
  },
  {
    name: 'TypeScript',
    blurb:
      'JavaScript with types. It catches the small mistakes before the browser does and makes React components easier to reason about.',
    snippet: 'type Build = { name: string; year: number }',
    uses: ['Types + interfaces', 'React components', 'Safer refactors'],
  },
  {
    name: 'Python',
    blurb:
      'The language behind my sensor scripts and Flask APIs — reading serial data, talking to MySQL and publishing MQTT messages.',
    snippet: 'def read_depth(): return sensor.read()',
    uses: ['Serial + sensors', 'Flask APIs', 'MySQL + MQTT'],
  },
  {
    name: 'C++',
    blurb:
      'What runs on the hardware: ESP32 firmware, LVGL screens and PlatformIO builds.',
    snippet: 'void setup() { lv_init(); }',
    uses: ['ESP32 firmware', 'LVGL', 'PlatformIO'],
  },
  {
    name: 'C#',
    blurb:
      'A typed, object-oriented language from the C family. Good for learning classes, interfaces and structure that scales past a single file.',
    snippet: 'public record Build(string Name);',
    uses: ['OOP', 'Strong typing', 'Desktop + tools'],
  },
  {
    name: 'Bash',
    blurb:
      'The glue between tools: moving files, running builds and automating the repetitive parts of a Linux setup.',
    snippet: 'for f in *.log; do wc -l "$f"; done',
    uses: ['Shell scripting', 'Build + file tasks', 'Linux tooling'],
  },
]
