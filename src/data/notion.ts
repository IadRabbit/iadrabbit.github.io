/**
 * Writeups / research / cheatsheets, pulled from the public Notion page
 * https://iadrabbit.notion.site/ at build time.
 *
 * Page layout expected on Notion:
 *   H2 (section, e.g. "CTF")  →  optional H3 (group, e.g. "CLOUD AWS")  →  bookmark / link-to-page blocks
 *
 * Notion has no official API for public pages, so we use the same endpoint the
 * notion.site front-end uses. If it fails (network, API change) the build still
 * succeeds and the writeups section is simply left out.
 */

export const NOTION_URL = 'https://iadrabbit.notion.site/';
const ROOT_PAGE_ID = '23efcf1b-5df5-809f-be02-e1e6c5542a84';
const API = 'https://iadrabbit.notion.site/api/v3/syncRecordValuesMain';

export type Writeup = {
  section: string;
  group?: string;
  title: string;
  description?: string;
  href: string;
  /** where the link points; defaults to notion */
  source?: 'notion' | 'github' | 'blog';
};

/** Entries that don't live on Notion, shown before the Notion ones in their section. */
const manualWriteups: Writeup[] = [
  {
    section: 'CTF',
    group: 'RomHack Camp 2026 · challenge author',
    title: 'Cyber Car Washer',
    description:
      'CTF challenge brought to RomHack Camp 2026 with the Meethack team: a MIFARE Classic 1K loyalty-card system whose per-sector keys are derived by a serverless AWS backend (Lambda + ALB, Terraform).',
    href: 'https://github.com/IadRabbit/cyber_car_washer_be',
    source: 'github',
  },
  {
    section: 'DevOps Tips',
    group: 'AWS · Sicuranext blog · Apr 2026',
    title: 'A nice approach to AWS security group management',
    description:
      'Stop chasing the IPs of ephemeral EC2s and Lambdas (or opening the whole VPC CIDR): reference security groups from other security groups. One SG for the server, one self-referencing SG for its clients, and SGs become logical network boundaries.',
    href: 'https://blog.sicuranext.com/a-nice-approach-to-aws-security-group-organization/',
    source: 'blog',
  },
];

type Block = {
  id: string;
  type: string;
  content?: string[];
  properties?: Record<string, [string, unknown[]?][]>;
};

const plain = (b: Block, prop: string) => (b.properties?.[prop] ?? []).map((s) => s[0]).join('').trim();

async function loadBlocks(ids: string[]): Promise<Map<string, Block>> {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ requests: ids.map((id) => ({ pointer: { table: 'block', id }, version: -1 })) }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Notion API ${res.status}`);
  const json = (await res.json()) as { recordMap?: { block?: Record<string, { value: Block | { value: Block } }> } };
  const map = new Map<string, Block>();
  for (const [id, rec] of Object.entries(json.recordMap?.block ?? {})) {
    const v = rec.value as Block & { value?: Block };
    map.set(id, v.value ?? v);
  }
  return map;
}

/** "Some-Page-Title-4c145ba3..." → "Some Page Title" */
const titleFromUrl = (href: string) => {
  try {
    const slug = new URL(href).pathname.split('/').pop() ?? '';
    return decodeURIComponent(slug.replace(/-?[0-9a-f]{32}$/, '')).replace(/-/g, ' ').trim();
  } catch {
    return href;
  }
};

const cleanHref = (href: string) => {
  try {
    const u = new URL(href);
    u.searchParams.delete('source');
    return u.toString();
  } catch {
    return href;
  }
};

export async function fetchWriteups(): Promise<Writeup[]> {
  const root = (await loadBlocks([ROOT_PAGE_ID])).get(ROOT_PAGE_ID);
  if (!root?.content?.length) throw new Error('Notion root page is empty');

  const out: Writeup[] = [];
  let level = root.content;
  const all = new Map<string, Block>();
  // Load the tree breadth-first, 3 levels deep (section → group → links)
  for (let depth = 0; depth < 3 && level.length; depth++) {
    const blocks = await loadBlocks(level);
    blocks.forEach((b, id) => all.set(id, b));
    level = [...blocks.values()].flatMap((b) => (b.type === 'page' ? [] : (b.content ?? [])));
  }

  const visit = (id: string, section: string, group?: string) => {
    const b = all.get(id);
    if (!b) return;
    if (b.type === 'header' || b.type === 'sub_header') {
      section = plain(b, 'title') || section;
      group = undefined;
    } else if (b.type === 'sub_sub_header') {
      group = plain(b, 'title') || group;
    } else if (b.type === 'bookmark' || b.type === 'page') {
      const href = b.type === 'bookmark' ? plain(b, 'link') : `${NOTION_URL}${b.id.replace(/-/g, '')}`;
      if (!href) return;
      let title = plain(b, 'title').replace(/\s*\|\s*Notion$/i, '') || titleFromUrl(href);
      // Generic titles ("CheatSheet") read better prefixed with their group
      if (group && /^cheat\s*sheet$/i.test(title)) title = `${group} cheatsheet`;
      const description = plain(b, 'description');
      out.push({
        section,
        group,
        title,
        description: description && description.length > 12 ? description : undefined,
        href: cleanHref(href),
      });
      return;
    }
    for (const child of b.content ?? []) visit(child, section, group);
  };
  for (const id of root.content) visit(id, 'Notes');
  return out;
}

let cached: Promise<Writeup[]> | undefined;

/** Manual entries + writeups from Notion (Notion part is skipped if unreachable). */
export function getWriteups(): Promise<Writeup[]> {
  cached ??= fetchWriteups()
    .catch((err) => {
      console.warn(`[notion] writeups skipped: ${err instanceof Error ? err.message : err}`);
      return [] as Writeup[];
    })
    .then((notion) => {
      // manual entries first within their section; Notion sections first, then manual-only ones
      const all = [...manualWriteups, ...notion];
      const order = [...new Set([...notion, ...manualWriteups].map((w) => w.section))];
      return order.flatMap((s) => all.filter((w) => w.section === s));
    });
  return cached;
}
