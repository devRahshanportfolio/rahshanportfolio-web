import { RowDataPacket } from "mysql2/promise";
import { ensureSchema, getPool, isDbConfigured } from "./db";
import {
  BenefitItem,
  EMPTY_SITE_SETTINGS,
  FaqItem,
  InsightItem,
  LegalPage,
  ProcessStep,
  ProgramItem,
  ResultItem,
  SiteSettings,
} from "./types";

function parseJson<T>(val: unknown, fallback: T): T {
  if (val == null) return fallback;
  if (typeof val === "string") {
    try {
      return JSON.parse(val) as T;
    } catch {
      return fallback;
    }
  }
  return val as T;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isDbConfigured()) return EMPTY_SITE_SETTINGS;
  await ensureSchema();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT data FROM rn_site_settings WHERE id = 1 LIMIT 1"
  );
  if (!rows.length) return EMPTY_SITE_SETTINGS;
  return {
    ...EMPTY_SITE_SETTINGS,
    ...parseJson<Partial<SiteSettings>>(rows[0].data, {}),
  };
}

export async function getPrograms(): Promise<ProgramItem[]> {
  if (!isDbConfigured()) return [];
  await ensureSchema();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT * FROM rn_programs ORDER BY sort_order ASC, id ASC"
  );
  return rows.map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    short_description: String(r.short_description),
    level: String(r.level),
    duration: String(r.duration),
    tags: String(r.tags || ""),
    image_url: String(r.image_url || ""),
    overview: String(r.overview || ""),
    availability_note: String(r.availability_note || ""),
    included_items: parseJson<string[]>(r.included_items, []),
    included_heading: String(r.included_heading || ""),
    cta_button_text: String(r.cta_button_text || ""),
    results_heading: String(r.results_heading || ""),
    result_quote: String(r.result_quote || ""),
    result_author: String(r.result_author || ""),
    result_meta: String(r.result_meta || ""),
    ready_heading: String(r.ready_heading || ""),
    ready_subtitle: String(r.ready_subtitle || ""),
    other_programs_heading: String(r.other_programs_heading || ""),
    sort_order: Number(r.sort_order || 0),
  }));
}

export async function getProgramBySlug(
  slug: string
): Promise<ProgramItem | null> {
  if (!isDbConfigured()) return null;
  await ensureSchema();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT * FROM rn_programs WHERE slug = ? LIMIT 1",
    [slug]
  );
  if (!rows.length) return null;
  const r = rows[0];
  return {
    id: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    short_description: String(r.short_description),
    level: String(r.level),
    duration: String(r.duration),
    tags: String(r.tags || ""),
    image_url: String(r.image_url || ""),
    overview: String(r.overview || ""),
    availability_note: String(r.availability_note || ""),
    included_items: parseJson<string[]>(r.included_items, []),
    included_heading: String(r.included_heading || ""),
    cta_button_text: String(r.cta_button_text || ""),
    results_heading: String(r.results_heading || ""),
    result_quote: String(r.result_quote || ""),
    result_author: String(r.result_author || ""),
    result_meta: String(r.result_meta || ""),
    ready_heading: String(r.ready_heading || ""),
    ready_subtitle: String(r.ready_subtitle || ""),
    other_programs_heading: String(r.other_programs_heading || ""),
    sort_order: Number(r.sort_order || 0),
  };
}

export async function getBenefits(): Promise<BenefitItem[]> {
  if (!isDbConfigured()) return [];
  await ensureSchema();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT * FROM rn_benefits ORDER BY sort_order ASC, id ASC"
  );
  return rows.map((r) => ({
    id: Number(r.id),
    title: String(r.title),
    description: String(r.description),
    variant: r.variant === "inverted" ? "inverted" : "default",
    image_url: String(r.image_url || ""),
    sort_order: Number(r.sort_order || 0),
  }));
}

export async function getProcessSteps(): Promise<ProcessStep[]> {
  if (!isDbConfigured()) return [];
  await ensureSchema();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT * FROM rn_process_steps ORDER BY sort_order ASC, step_number ASC"
  );
  return rows.map((r) => ({
    id: Number(r.id),
    step_number: Number(r.step_number),
    tab_label: String(r.tab_label),
    title: String(r.title),
    description: String(r.description),
    sort_order: Number(r.sort_order || 0),
  }));
}

export async function getResults(): Promise<ResultItem[]> {
  if (!isDbConfigured()) return [];
  await ensureSchema();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT * FROM rn_results ORDER BY sort_order ASC, id ASC"
  );
  return rows.map((r) => ({
    id: Number(r.id),
    quote: String(r.quote),
    author_name: String(r.author_name),
    author_meta: String(r.author_meta),
    before_image_url: String(r.before_image_url || ""),
    after_image_url: String(r.after_image_url || ""),
    before_position: r.before_position != null ? Number(r.before_position) : 20,
    after_position: r.after_position != null ? Number(r.after_position) : 20,
    sort_order: Number(r.sort_order || 0),
  }));
}

export async function getFaqs(): Promise<FaqItem[]> {
  if (!isDbConfigured()) return [];
  await ensureSchema();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT * FROM rn_faqs ORDER BY sort_order ASC, id ASC"
  );
  return rows.map((r) => ({
    id: Number(r.id),
    question: String(r.question),
    answer: String(r.answer),
    sort_order: Number(r.sort_order || 0),
  }));
}

export async function getInsights(): Promise<InsightItem[]> {
  if (!isDbConfigured()) return [];
  await ensureSchema();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT * FROM rn_insights ORDER BY sort_order ASC, id DESC"
  );
  return rows.map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    category: String(r.category),
    published_date: String(r.published_date),
    read_time: String(r.read_time),
    author_name: String(r.author_name || ""),
    excerpt: String(r.excerpt || ""),
    content: String(r.content || ""),
    cover_image_url: String(r.cover_image_url || ""),
    sort_order: Number(r.sort_order || 0),
  }));
}

export async function getInsightBySlug(
  slug: string
): Promise<InsightItem | null> {
  if (!isDbConfigured()) return null;
  await ensureSchema();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT * FROM rn_insights WHERE slug = ? LIMIT 1",
    [slug]
  );
  if (!rows.length) return null;
  const r = rows[0];
  return {
    id: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    category: String(r.category),
    published_date: String(r.published_date),
    read_time: String(r.read_time),
    author_name: String(r.author_name || ""),
    excerpt: String(r.excerpt || ""),
    content: String(r.content || ""),
    cover_image_url: String(r.cover_image_url || ""),
    sort_order: Number(r.sort_order || 0),
  };
}

export async function getLegalPage(slug: string): Promise<LegalPage | null> {
  if (!isDbConfigured()) return null;
  await ensureSchema();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    "SELECT * FROM rn_legal_pages WHERE slug = ? LIMIT 1",
    [slug]
  );
  if (!rows.length) return null;
  const r = rows[0];
  return {
    slug: String(r.slug),
    title: String(r.title),
    subtitle: String(r.subtitle || ""),
    content: String(r.content || ""),
    last_updated: String(r.last_updated || ""),
  };
}

export async function getAllHomeContent() {
  const [settings, programs, benefits, processSteps, results, faqs] =
    await Promise.all([
      getSiteSettings(),
      getPrograms(),
      getBenefits(),
      getProcessSteps(),
      getResults(),
      getFaqs(),
    ]);

  return { settings, programs, benefits, processSteps, results, faqs };
}
