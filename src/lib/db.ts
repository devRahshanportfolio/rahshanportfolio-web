import mysql, { Pool, RowDataPacket } from "mysql2/promise";
import bcrypt from "bcryptjs";
import { HARDCODED_ADMIN_EMAIL, HARDCODED_ADMIN_PASSWORD } from "@/lib/auth";

declare global {
  // eslint-disable-next-line no-var
  var __rnMysqlPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __rnSchemaInitialized: boolean | undefined;
}

function hasValidDatabaseUrl(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return false;
  if (
    url.includes("gateway01.REGION.") ||
    url.includes("USER:PASSWORD@") ||
    url.includes("/DATABASE_NAME")
  ) {
    return false;
  }
  return true;
}

function hasValidTidbVars(): boolean {
  const host = process.env.TIDB_HOST?.trim();
  const user = process.env.TIDB_USER?.trim();
  const db = process.env.TIDB_DATABASE?.trim();
  if (!host || !user || !db) return false;
  if (user === "your_tidb_user" || host.includes("REGION")) return false;
  return true;
}

export function isDbConfigured(): boolean {
  return hasValidDatabaseUrl() || hasValidTidbVars();
}

export function getPool(): Pool {
  if (global.__rnMysqlPool) {
    return global.__rnMysqlPool;
  }

  const useSsl = process.env.TIDB_SSL !== "false";
  const sslConfig = useSsl
    ? { minVersion: "TLSv1.2" as const, rejectUnauthorized: true }
    : undefined;

  if (hasValidDatabaseUrl()) {
    const url = new URL(process.env.DATABASE_URL!.trim());
    global.__rnMysqlPool = mysql.createPool({
      host: url.hostname,
      port: Number(url.port || 4000),
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
      database: url.pathname.replace(/^\//, ""),
      ssl: sslConfig,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
    });
  } else {
    global.__rnMysqlPool = mysql.createPool({
      host: process.env.TIDB_HOST,
      port: Number(process.env.TIDB_PORT || 4000),
      user: process.env.TIDB_USER,
      password: process.env.TIDB_PASSWORD,
      database: process.env.TIDB_DATABASE,
      ssl: sslConfig,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
    });
  }

  return global.__rnMysqlPool;
}

export async function ensureSchema(): Promise<void> {
  if (!isDbConfigured()) return;
  if (global.__rnSchemaInitialized) return;

  const pool = getPool();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS rn_site_settings (
      id INT PRIMARY KEY DEFAULT 1,
      data JSON NOT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS rn_programs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(191) NOT NULL UNIQUE,
      title VARCHAR(255) NOT NULL,
      short_description TEXT NOT NULL,
      level VARCHAR(120) NOT NULL,
      duration VARCHAR(120) NOT NULL,
      tags VARCHAR(255) DEFAULT '',
      image_url TEXT,
      overview TEXT,
      availability_note VARCHAR(255) DEFAULT '',
      included_items JSON,
      included_heading VARCHAR(160) DEFAULT '',
      cta_button_text VARCHAR(160) DEFAULT '',
      results_heading VARCHAR(160) DEFAULT '',
      result_quote TEXT,
      result_author VARCHAR(160) DEFAULT '',
      result_meta VARCHAR(255) DEFAULT '',
      ready_heading VARCHAR(160) DEFAULT '',
      ready_subtitle TEXT,
      other_programs_heading VARCHAR(160) DEFAULT '',
      sort_order INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS rn_benefits (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      variant VARCHAR(32) DEFAULT 'default',
      image_url TEXT,
      sort_order INT DEFAULT 0
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS rn_process_steps (
      id INT AUTO_INCREMENT PRIMARY KEY,
      step_number INT NOT NULL,
      tab_label VARCHAR(64) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      sort_order INT DEFAULT 0
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS rn_results (
      id INT AUTO_INCREMENT PRIMARY KEY,
      quote TEXT NOT NULL,
      author_name VARCHAR(160) NOT NULL,
      author_meta VARCHAR(255) NOT NULL,
      before_image_url TEXT,
      after_image_url TEXT,
      before_position INT DEFAULT 20,
      after_position INT DEFAULT 20,
      sort_order INT DEFAULT 0
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS rn_faqs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      question VARCHAR(500) NOT NULL,
      answer TEXT NOT NULL,
      sort_order INT DEFAULT 0
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS rn_insights (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(191) NOT NULL UNIQUE,
      title VARCHAR(255) NOT NULL,
      category VARCHAR(100) NOT NULL,
      published_date VARCHAR(64) NOT NULL,
      read_time VARCHAR(64) NOT NULL,
      author_name VARCHAR(120) NOT NULL DEFAULT 'RAHSHAN',
      excerpt TEXT,
      content LONGTEXT NOT NULL,
      cover_image_url TEXT,
      sort_order INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS rn_legal_pages (
      slug VARCHAR(64) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      subtitle TEXT,
      content LONGTEXT NOT NULL,
      last_updated VARCHAR(64) NOT NULL
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS rn_inquiries (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(160) NOT NULL,
      email VARCHAR(191) NOT NULL DEFAULT '',
      phone VARCHAR(40) NOT NULL DEFAULT '',
      program_interest VARCHAR(160) NOT NULL,
      primary_goal VARCHAR(160) NOT NULL,
      message TEXT NOT NULL,
      status VARCHAR(32) DEFAULT 'new',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const [inqCols] = await pool.query<RowDataPacket[]>(
    "SHOW COLUMNS FROM rn_inquiries LIKE 'phone'"
  );
  if (inqCols.length === 0) {
    await pool.query(
      "ALTER TABLE rn_inquiries ADD COLUMN phone VARCHAR(40) NOT NULL DEFAULT '' AFTER email"
    );
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS rn_admins (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(191) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      name VARCHAR(120) NOT NULL DEFAULT 'RAHSHAN Admin',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Ensure initial admin account exists
  const [adminRows] = await pool.query<RowDataPacket[]>(
    "SELECT COUNT(*) as cnt FROM rn_admins"
  );
  if (Number(adminRows[0]?.cnt || 0) === 0) {
    const hash = await bcrypt.hash(HARDCODED_ADMIN_PASSWORD, 10);
    await pool.query(
      "INSERT INTO rn_admins (email, password_hash, name) VALUES (?, ?, ?)",
      [HARDCODED_ADMIN_EMAIL, hash, "RAHSHAN Admin"]
    );
  }

  global.__rnSchemaInitialized = true;
}
