/**
 * family.js — THE family metadata manifest. One place for the facts every
 * wicked-* site repeats: which planes exist, which products sit on them, where
 * each one lives, and the one-line claim each surface makes about it.
 *
 * Consumers (keep this list current when you add one):
 *   - this repo: components/Topbar.astro (the product path's product link,
 *     the Wicked Labs and Media links; on the two sites, `href` for the lab's product
 *     page), components/Footer.astro (one link column per plane, the
 *     Media column and the latest-bit promo card),
 *     components/SameGarden.astro (the four-plane map)
 *   - wickedagile: src/components/Shipped.astro (`layers` / `capstone` /
 *     `packages`) and src/scripts/data.js (`FEATURED`)
 * Presentation-only data (preview indexes, animation order) stays with the
 * consumer; facts and copy live here.
 *
 * Plain ESM with no regex literals: the Astro 4 compiler on some consumer sites
 * mis-parses regex literals in aliased shared code (README gotcha), and the
 * apex imports this file from a client script as well as from frontmatter.
 *
 * COPY RULE: a claim here describes what ships today, in the mode where it
 * holds, in plain words a buyer reads (no internal jargon: "agent", not
 * "seat"; "job", not "run"; "sandbox", not "floor"; "rules", not "steering").
 * The engine's own honesty labels are the yardstick: a job whose only reviewer
 * would be its builder stops unless launched as "reduced assurance", and
 * an ungated phase is "approved by default, not verified". Don't write a
 * sentence those labels would contradict. Numbers here (languages) are
 * measured from the source: 114 = the rows in wicked-estate's
 * crates/wicked-estate-extract/languages.toml.
 */

export const GH = 'https://github.com/mikeparcewski';

/** Wicked Labs: the lab page. The Topbar's flask button and its phone-menu row link LAB, and so
 *  does the "labs" crumb of a product site's path ("Wicked Agile / labs / wicked-crew"). LAB is the
 *  one place the address lives. */
export const LAB = 'https://wickedlabs.ai/';

/** The lab switch (DES-SITES-V2 §8, §9 step 7). false: every href is today's (the product sites,
 *  the repos). true: the tier-aware lab hrefs, where the product sites redirect to: studio, crew,
 *  garden and estate go to their lab page, interactive to studio's (it is surfaced through studio),
 *  core and bus to the lab's under-the-hood strip, the installer to its start command; and SITES
 *  becomes the two sites. One switch, flipped in the redirect step, not before. */
export const LAB_HREFS = false;

/** Every family member's address: [today's, the lab's]. The lab is one page that routes by hash: a product's
 *  page is `#/<id>` (a path under it, wickedlabs.ai/crew/, is GitHub Pages' 404); `#components` and `#start` are
 *  anchors on its home page. */
const HREFS = {
  'wicked-studio': ['https://ws.wickedagile.com', `${LAB}#/studio`],
  'wicked-crew': ['https://wc.wickedagile.com', `${LAB}#/crew`],
  'wicked-garden': ['https://wg.wickedagile.com', `${LAB}#/garden`],
  'wicked-estate': ['https://we.wickedagile.com', `${LAB}#/estate`],
  'wicked-interactive': [`${GH}/wicked-interactive`, `${LAB}#/studio`],
  'wicked-core': [`${GH}/wicked-core`, `${LAB}#components`],
  'wicked-bus': [`${GH}/wicked-bus`, `${LAB}#components`],
  'wicked-installer': [`${GH}/wicked-installer`, `${LAB}#start`],
};

/** A family member's address by package name, as the switch says (or as `lab` says, for tests and
 *  previews); `undefined` when it is not in the family. */
export function href(name, lab = LAB_HREFS) {
  const h = HREFS[name];
  return h ? h[lab ? 1 : 0] : undefined;
}

/** The family one-liner: what the whole platform does, in three sentences. */
export const FAMILY_LINE = 'Your coding agents do the work. A different agent checks it against your rules. You get the evidence.';

/** The planes, TOP → BOTTOM. `contract` names the seam BELOW the plane (long
 *  form on the map, `seam` for tight layouts); the bottom plane has none. */
export const PLANES = [
  {
    key: 'experience',
    name: 'Experience',
    color: '#f0a868', tint: '#f6bd8a',          // mirrors --plane-experience
    role: 'Where you direct your agents',
    note: 'where you direct agents',
    owns: 'The screens you use: start a job, watch it, answer the decisions that need you.',
    contract: 'start a job · watch it · answer its questions — through one API',
    seam: 'start a job · watch it · answer its questions',
    products: [
      {
        name: 'wicked-studio', short: 'studio', kind: 'the surface', tag: 'where you direct agents', lang: 'TS',
        href: href('wicked-studio'), repo: `${GH}/wicked-studio`, hasSite: true,
        screenshot: '/screenshots/wicked-studio.png',
        blurb: 'The ADE (agentic development environment) for running a team of coding agents: start a job with a chat, build apps over your data, answer what needs you.',
        desc: 'The ADE (agentic development environment) for running a team of coding agents. Start a job with a chat; it proposes a plan, and nothing starts until you confirm it. Sign your agents in once on the Agents page; they work in sandboxes while you watch, and every decision that matters waits for you with the evidence one click away. Build apps and dashboards over your databases in a chat, where each change you ask for is reviewed by a different agent, and ask a question of your data: its query runs only when you confirm it.',
      },
    ],
  },
  {
    key: 'control',
    name: 'Control',
    color: '#d2a8ff', tint: '#e2c5ff',          // mirrors --plane-control
    role: 'Intent in, gated work out',
    note: 'checked jobs',
    owns: 'Runs the jobs, checks every step, keeps the evidence: your coding agents as sandboxed workers.',
    contract: 'calls skills from sandboxed agents — a failed check sends the work back, waits for you or stops the job; every verdict lands in the record',
    seam: 'calls skills from sandboxed agents — a failed check sends the work back, waits for you or stops the job',
    products: [
      {
        name: 'wicked-crew', short: 'crew', kind: 'the control plane', tag: 'runs and checks jobs', lang: 'TS',
        href: href('wicked-crew'), repo: `${GH}/wicked-crew`, hasSite: true,
        screenshot: '/screenshots/wicked-crew.png',
        blurb: 'Runs your agents in sandboxes, with one read-only gate to your databases. By default a different agent reviews the work, and every gate says what actually ran.',
        desc: 'Runs the jobs studio starts, with your coding agents in sandboxes that see placeholders, not your keys (a Claude subscription’s sign-in token is the one exception). By default a different agent reviews the work against your rules; when only the builder could review it, the job stops unless you launch it as “reduced assurance”, which is labelled everywhere. Feature, bug-fix, migration, MCP-server and editor-plugin jobs pass acceptance testing before delivery unless waived or skipped, which is labelled. Gates report the checks that actually ran, and an unverified pass is labelled. Agents read a database only through one gate, and only in the projects you pick (an API or MCP server’s tools reach them as MCP tools, under your approvals): read-only SQL, a 10-second deadline, at most 200 rows, and every result marked untrusted and cited.',
      },
    ],
  },
  {
    key: 'capability',
    name: 'Capability',
    color: '#56d364', tint: '#7ee787',          // mirrors --plane-capability
    role: 'What agents can do',   // short enough not to orphan a word in the narrow rail
    note: 'the catalog',
    owns: 'Skills, tools, playbooks and the QE specialists: how agents touch the record.',
    contract: 'reads & writes the record through its contract — never around it',
    seam: 'reads & writes the record — never around it',
    products: [
      {
        name: 'wicked-garden', short: 'garden', kind: 'the catalog', tag: 'skills and tools', lang: 'JS',
        href: href('wicked-garden'), repo: `${GH}/wicked-garden`, hasSite: true,
        screenshot: '/screenshots/wicked-garden.png',
        blurb: 'The skills your coding agent can’t build alone: proof from evidence, graph-aware refactors, 40 QE specialists.',
        desc: 'The skills your coding agent can’t build alone. A proof gate re-checks “done” from evidence, in your agent, in CI or in a crew job. Graph-aware search and refactors see links grep can’t, 40 QE specialists test the work, and a review panel of your other agents weighs in when a decision is disputed (a same-family fallback is labelled). Open to your own skill packs.',
      },
    ],
  },
  {
    key: 'foundation',
    name: 'Foundation',
    color: '#79c0ff', tint: '#a5d6ff',          // mirrors --plane-foundation
    role: 'The system of record',
    note: 'the record',
    owns: 'Code graph · memory · knowledge · evidence · events. Local, with no servers to run.',
    contract: null,
    seam: null,
    products: [
      {
        name: 'wicked-estate', short: 'estate', kind: 'the record', tag: 'what agents know', lang: 'RS',
        href: href('wicked-estate'), repo: `${GH}/wicked-estate`, hasSite: true,
        screenshot: '/screenshots/wicked-estate.png',
        blurb: 'What your agents know about your system: code graph, memory, knowledge and database structure, never rows.',
        desc: 'What your agents know about your system. A code graph over 114 languages (depth varies by language) shows what breaks if you change something, including the event and command links grep never sees. Memory (what happened, what you told it) and knowledge (what it learned from your code and docs) stay separate and cited. It holds your data sources’ structure, never their rows, and the data shapes you approve, linked to the code that describes them. A local CLI and MCP server your agents can query.',
      },
      {
        name: 'wicked-interactive', short: 'interactive', kind: 'the document engine', tag: 'documents', lang: 'JS',
        href: href('wicked-interactive'), repo: `${GH}/wicked-interactive`, hasSite: false,
        blurb: 'The engine behind the docs, decks and captioned demo recordings studio produces. You use it through studio.',
        desc: 'The document engine: docs with version history, HTML/PDF/PPTX export, and captioned screen recordings of your app (no voice-over). crew runs it for you and studio is where you use it, so you never visit it directly.',
      },
    ],
  },
];

/** Every product, flat, top-down, each carrying its plane's key/name/colour. */
export const PRODUCTS = PLANES.flatMap((p) =>
  p.products.map((s) => ({ ...s, plane: p.key, planeName: p.name, color: p.color, tint: p.tint })),
);

/** One product by package name (`undefined` when it is not in the family). */
export function product(name) {
  return PRODUCTS.find((s) => s.name === name);
}

/** The sites to visit: today the products that have a site (the nav, footer and preview set); with
 *  LAB_HREFS, the two sites, the company and the lab. */
export function sitesFor(lab = LAB_HREFS) {
  return lab
    ? [
      { name: 'wickedagile', short: 'Wicked Agile', href: 'https://wickedagile.com/', hasSite: true },
      { name: 'wickedlabs', short: 'Wicked Labs', href: LAB, hasSite: true },
    ]
    : PRODUCTS.filter((s) => s.hasSite).map((s) => ({ ...s, href: href(s.name, false) }));
}
export const SITES = sitesFor();

/** The family strip line every footer carries. */
export const TAGLINE = 'One surface · one control plane · one catalog · one record';

/** Media: wicked bits, the family's interactive pieces and media. The Topbar and the Footer's
 *  Media column link BITS; the footer's promo card shows LATEST_BIT, so posting the next bit
 *  is a one-line change here (title, one plain line, its path on bits). BITS is the one place
 *  the address lives: bits.wickedagile.com (the bits site's custom domain, served at its root). */
export const BITS = 'https://bits.wickedagile.com/';
export const LATEST_BIT = { title: 'The Work: the one-shift factory', line: 'Job in. Crew out. A playable scrolling factory.', href: `${BITS}the-work-factory/` };


/** Compact directory for Mike's personal sites. Keep these purposes short enough to scan in a footer.
 * Existing product pages continue to use PLANES; this directory is an explicit Footer opt-in. */
export const FOOTER_PROJECTS = [
  ['wicked-studio', 'Direct a team of coding agents.', href('wicked-studio', true), 'experience'],
  ['wicked-crew', 'Orchestrate jobs, checks, and evidence.', href('wicked-crew', true), 'control'],
  ['wicked-garden', 'Skills, tools, and playbooks for agents.', href('wicked-garden', true), 'capability'],
  ['wicked-estate', 'Code graph, memory, and knowledge.', href('wicked-estate', true), 'foundation'],
  ['wicked-core', 'The agent execution engine.', `${GH}/wicked-core`, 'control'],
  ['wicked-bus', 'Durable events and coordination.', `${GH}/wicked-bus`, 'foundation'],
  ['wicked-interactive', 'Documents, decks, and recordings.', `${GH}/wicked-interactive`, 'experience'],
  ['wicked-installer', 'Set up the Wicked tools.', `${GH}/wicked-installer`, 'capability'],
].map(([name, purpose, href, plane]) => ({ name, purpose, href, plane }));
