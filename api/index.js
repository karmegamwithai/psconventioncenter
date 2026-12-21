// Auto-generated Vercel Serverless Function bundle from src/vercel-entry.ts
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/server-app.ts
import express from "express";
import path from "path";
import fs2 from "fs";
import os from "os";
import crypto3 from "crypto";
import * as dotenv2 from "dotenv";
import { eq, desc, asc, ilike, or, and, sql } from "drizzle-orm";

// src/db/index.ts
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";

// src/db/schema.ts
var schema_exports = {};
__export(schema_exports, {
  adminCredentials: () => adminCredentials,
  bookingEnquiries: () => bookingEnquiries,
  bookingEnquiriesRelations: () => bookingEnquiriesRelations,
  contactEnquiries: () => contactEnquiries,
  galleryImages: () => galleryImages,
  galleryImagesRelations: () => galleryImagesRelations,
  users: () => users,
  usersRelations: () => usersRelations
});
import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
var users = pgTable("users", {
  id: serial("id").primaryKey(),
  uid: text("uid").notNull().unique(),
  email: text("email").notNull(),
  role: text("role").default("user").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});
var adminCredentials = pgTable("admin_credentials", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  salt: text("salt").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var bookingEnquiries = pgTable("booking_enquiries", {
  id: serial("id").primaryKey(),
  referenceCode: text("reference_code").notNull().unique(),
  customerName: text("customer_name").notNull(),
  phoneNumber: text("phone_number").notNull(),
  email: text("email").default("").notNull(),
  eventDate: text("event_date").notNull(),
  eventDates: text("event_dates").notNull(),
  session: text("session").default("FULL_DAY").notNull(),
  eventType: text("event_type").notNull(),
  hallSelection: text("hall_selection").default("Main Hall (Hall 1)").notNull(),
  expectedGuests: integer("expected_guests").default(500).notNull(),
  cateringPreference: text("catering_preference").default("NEED_ASSISTANCE").notNull(),
  guestRoomRequirement: text("guest_room_requirement").default("Decide Later").notNull(),
  message: text("message").default("").notNull(),
  status: text("status").default("PENDING").notNull(),
  userId: integer("user_id").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
var contactEnquiries = pgTable("contact_enquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phoneNumber: text("phone_number").notNull(),
  message: text("message").notNull(),
  status: text("status").default("UNREAD").notNull(),
  submissionDate: timestamp("submission_date").defaultNow().notNull()
});
var galleryImages = pgTable("gallery_images", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  caption: text("caption").default("").notNull(),
  uploadedById: integer("uploaded_by_id").references(() => users.id, { onDelete: "set null" }),
  uploadDate: timestamp("upload_date").defaultNow().notNull()
});
var usersRelations = relations(users, ({ many }) => ({
  bookingEnquiries: many(bookingEnquiries),
  galleryImages: many(galleryImages)
}));
var bookingEnquiriesRelations = relations(bookingEnquiries, ({ one }) => ({
  user: one(users, {
    fields: [bookingEnquiries.userId],
    references: [users.id]
  })
}));
var galleryImagesRelations = relations(galleryImages, ({ one }) => ({
  uploadedBy: one(users, {
    fields: [galleryImages.uploadedById],
    references: [users.id]
  })
}));

// src/db/index.ts
import * as dotenv from "dotenv";
dotenv.config({ quiet: true });
var { Pool } = pg;
function cleanEnv(val) {
  if (typeof val !== "string") return "";
  return val.trim().replace(/^["']|["']$/g, "").trim();
}
function getRawConnectionString() {
  const candidates = [
    process.env.SUPABASE_DB_URL,
    process.env.DATABASE_URL,
    process.env.POSTGRES_URL,
    process.env.POSTGRES_PRISMA_URL,
    process.env.SUPABASE_DATABASE_URL
  ];
  for (const val of candidates) {
    const cleaned = cleanEnv(val);
    if (cleaned.length > 0) return cleaned;
  }
  return "";
}
function isLocalHostname(host) {
  const normalized = host.trim().toLowerCase();
  return normalized === "localhost" || normalized === "127.0.0.1" || normalized === "::1";
}
function resolveSslConfig(connectionString, host) {
  const envSsl = cleanEnv(process.env.SUPABASE_DB_SSL || process.env.DB_SSL).toLowerCase();
  if (envSsl === "false" || envSsl === "0" || envSsl === "disable") {
    return false;
  }
  if (envSsl === "true" || envSsl === "1" || envSsl === "require") {
    return { rejectUnauthorized: false };
  }
  if (connectionString) {
    try {
      const parsed = new URL(connectionString);
      const sslMode = parsed.searchParams.get("sslmode")?.toLowerCase();
      if (sslMode === "disable") return false;
      if (isLocalHostname(parsed.hostname) && !sslMode) return false;
      return { rejectUnauthorized: false };
    } catch {
      return { rejectUnauthorized: false };
    }
  }
  if (host && isLocalHostname(host)) {
    return false;
  }
  return { rejectUnauthorized: false };
}
function sanitizeConnectionString(connectionString) {
  if (!connectionString) return "";
  try {
    const parsed = new URL(connectionString);
    parsed.searchParams.delete("sslmode");
    parsed.searchParams.delete("pgbouncer");
    return parsed.toString();
  } catch {
    return connectionString;
  }
}
var rawConnectionString = getRawConnectionString();
var dbHost = cleanEnv(process.env.SUPABASE_DB_HOST || process.env.SQL_HOST);
var dbPort = Number(cleanEnv(process.env.SUPABASE_DB_PORT || process.env.SQL_PORT)) || 5432;
var dbUser = cleanEnv(process.env.SUPABASE_DB_USER || process.env.SQL_USER) || (cleanEnv(process.env.SUPABASE_DB_HOST) ? "postgres" : "");
var dbPassword = cleanEnv(process.env.SUPABASE_DB_PASSWORD || process.env.SQL_PASSWORD);
var dbName = cleanEnv(process.env.SUPABASE_DB_NAME || process.env.SQL_DB_NAME) || (cleanEnv(process.env.SUPABASE_DB_HOST) ? "postgres" : "");
var isDatabaseConfigured = Boolean(
  rawConnectionString || dbHost && dbUser && dbName
);
var dbUnavailableUntil = 0;
function isDatabaseHealthy() {
  if (!isDatabaseConfigured) return false;
  return Date.now() >= dbUnavailableUntil;
}
function markDatabaseFailure(context, err) {
  const msg = err instanceof Error ? err.message : String(err);
  const causeMsg = err && typeof err === "object" && "cause" in err && err.cause instanceof Error ? err.cause.message : "";
  const combined = `${msg} ${causeMsg}`.toLowerCase();
  if (combined.includes("timeout") || combined.includes("econnrefused") || combined.includes("enotfound") || combined.includes("enoent") || combined.includes("econnreset") || combined.includes("terminated") || combined.includes("connect") || combined.includes("ssl") || combined.includes("certificate")) {
    dbUnavailableUntil = Date.now() + 1e4;
  }
  console.warn(`[db] Query error in ${context}: ${causeMsg || msg}`);
}
var createPool = () => {
  if (!global._postgresPool) {
    if (!isDatabaseConfigured) {
      global._postgresPool = {
        query: async () => ({ rows: [] }),
        connect: async () => ({
          query: async () => ({ rows: [] }),
          release: () => {
          }
        }),
        on: () => global._postgresPool
      };
      return global._postgresPool;
    }
    try {
      const ssl = resolveSslConfig(rawConnectionString, dbHost);
      const poolConfig = rawConnectionString ? {
        connectionString: sanitizeConnectionString(rawConnectionString),
        ssl,
        max: process.env.VERCEL ? 3 : 10,
        idleTimeoutMillis: 3e4,
        connectionTimeoutMillis: 15e3
      } : {
        host: dbHost || void 0,
        port: dbPort,
        user: dbUser || void 0,
        password: dbPassword || void 0,
        database: dbName || void 0,
        ssl,
        max: process.env.VERCEL ? 3 : 10,
        idleTimeoutMillis: 3e4,
        connectionTimeoutMillis: 15e3
      };
      global._postgresPool = new Pool(poolConfig);
      global._postgresPool.on("error", (err) => {
        console.error("Unexpected error on idle PostgreSQL pool client:", err);
      });
    } catch (err) {
      console.warn("[db] Database not connected \u2014 using mock fallback:", err);
      global._postgresPool = {
        query: async () => ({ rows: [] }),
        connect: async () => ({
          query: async () => ({ rows: [] }),
          release: () => {
          }
        }),
        on: () => global._postgresPool
      };
    }
  }
  return global._postgresPool;
};
var pool = createPool();
var dbInstance;
try {
  dbInstance = drizzle(pool, { schema: schema_exports });
} catch (err) {
  console.warn("[db] Drizzle initialization failed \u2014 using mock fallback:", err);
  const noOp = {
    findMany: async () => [],
    findFirst: async () => null,
    findUnique: async () => null,
    create: async (d) => d?.data ?? {},
    update: async (d) => d?.data ?? {},
    delete: async () => ({})
  };
  dbInstance = new Proxy({}, {
    get: (_, prop) => prop === "query" ? new Proxy({}, { get: () => noOp }) : async () => []
  });
}
var db = dbInstance;

// src/middleware/auth.ts
import crypto2 from "crypto";

// src/lib/firebase-admin.ts
import crypto from "crypto";
import fs from "fs";
var GOOGLE_CERTS_URL = "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";
var cachedCerts = null;
var cachedCertsExpiry = 0;
function getFirebaseProjectId() {
  try {
    const configUrl = new URL("../../firebase-applet-config.json", import.meta.url);
    const parsed = JSON.parse(fs.readFileSync(configUrl, "utf-8"));
    if (parsed && typeof parsed.projectId === "string" && parsed.projectId.trim()) {
      return parsed.projectId.trim();
    }
  } catch {
  }
  return "gen-lang-client-0063905374";
}
async function fetchGooglePublicCerts() {
  if (cachedCerts && Date.now() < cachedCertsExpiry) {
    return cachedCerts;
  }
  const res = await fetch(GOOGLE_CERTS_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch Google public certificates (${res.status})`);
  }
  const cacheControl = res.headers.get("cache-control") || "";
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const maxAgeSec = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
  cachedCerts = await res.json();
  cachedCertsExpiry = Date.now() + maxAgeSec * 1e3;
  return cachedCerts;
}
var adminAuth = {
  async verifyIdToken(token) {
    const parts = token.split(".");
    if (parts.length !== 3) {
      throw new Error("Malformed Firebase ID token");
    }
    const [headerB64, payloadB64, signatureB64] = parts;
    const header = JSON.parse(Buffer.from(headerB64, "base64url").toString("utf-8"));
    const payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf-8"));
    if (header.alg !== "RS256" || !header.kid) {
      throw new Error("Unsupported Firebase ID token algorithm");
    }
    const projectId = getFirebaseProjectId();
    const nowSec = Math.floor(Date.now() / 1e3);
    if (typeof payload.exp !== "number" || payload.exp <= nowSec) {
      throw new Error("Firebase ID token has expired");
    }
    if (payload.aud !== projectId) {
      throw new Error("Firebase ID token audience mismatch");
    }
    if (payload.iss !== `https://securetoken.google.com/${projectId}`) {
      throw new Error("Firebase ID token issuer mismatch");
    }
    if (typeof payload.sub !== "string" || !payload.sub) {
      throw new Error("Firebase ID token subject missing");
    }
    const certs = await fetchGooglePublicCerts();
    const cert = certs[header.kid];
    if (!cert) {
      throw new Error("No matching Google public certificate found for token");
    }
    const verifier = crypto.createVerify("RSA-SHA256");
    verifier.update(`${headerB64}.${payloadB64}`);
    verifier.end();
    const isValid = verifier.verify(cert, Buffer.from(signatureB64, "base64url"));
    if (!isValid) {
      throw new Error("Invalid Firebase ID token signature");
    }
    return {
      uid: payload.sub,
      email: typeof payload.email === "string" ? payload.email : void 0
    };
  }
};

// src/middleware/auth.ts
function cleanEnvValue(val) {
  if (typeof val !== "string") return "";
  return val.trim().replace(/^["']|["']$/g, "").trim();
}
function getConfiguredAdminUsername() {
  const candidates = [
    process.env.ADMIN_USERNAME,
    process.env.ADMIN_USER,
    process.env.ADMIN_EMAIL,
    process.env.ADMIN_ID,
    process.env.VITE_ADMIN_USERNAME,
    process.env.VITE_ADMIN_USER,
    process.env.VITE_ADMIN_EMAIL,
    process.env.NEXT_PUBLIC_ADMIN_USERNAME,
    process.env.NEXT_PUBLIC_ADMIN_USER
  ];
  for (const val of candidates) {
    const cleaned = cleanEnvValue(val);
    if (cleaned.length > 0) {
      return cleaned;
    }
  }
  return "admin";
}
function getConfiguredAdminPassword() {
  const candidates = [
    process.env.ADMIN_PASSWORD,
    process.env.ADMIN_PASS,
    process.env.ADMIN_SECRET,
    process.env.VITE_ADMIN_PASSWORD,
    process.env.VITE_ADMIN_PASS,
    process.env.NEXT_PUBLIC_ADMIN_PASSWORD,
    process.env.NEXT_PUBLIC_ADMIN_PASS
  ];
  for (const val of candidates) {
    const cleaned = cleanEnvValue(val);
    if (cleaned.length > 0) {
      return cleaned;
    }
  }
  return "";
}
function getConfiguredImageUrl() {
  const candidates = [
    process.env.IMAGE_URL,
    process.env.ADMIN_IMAGE_URL,
    process.env.GALLERY_IMAGE_URL,
    process.env.VITE_IMAGE_URL,
    process.env.VITE_ADMIN_IMAGE_URL,
    process.env.VITE_GALLERY_IMAGE_URL,
    process.env.NEXT_PUBLIC_IMAGE_URL
  ];
  for (const val of candidates) {
    const cleaned = cleanEnvValue(val);
    if (cleaned.length > 0) {
      return cleaned;
    }
  }
  return "";
}
function getSessionSigningKey() {
  const secretSource = cleanEnvValue(process.env.SESSION_SECRET) || cleanEnvValue(process.env.JWT_SECRET) || getConfiguredAdminPassword() || cleanEnvValue(process.env.SUPABASE_DB_PASSWORD) || cleanEnvValue(process.env.DATABASE_URL) || cleanEnvValue(process.env.SQL_PASSWORD) || getConfiguredAdminUsername() || "padmasena-convention-centre-stateless-key";
  return crypto2.createHash("sha256").update(`padmasena-session-v1:${secretSource}`).digest();
}
var TOKEN_TTL_MS = 12 * 60 * 60 * 1e3;
function hashPassword(password, salt) {
  const effectiveSalt = salt || crypto2.randomBytes(16).toString("hex");
  const derivedKey = crypto2.scryptSync(password, effectiveSalt, 64);
  return {
    hash: derivedKey.toString("hex"),
    salt: effectiveSalt
  };
}
function verifyPassword(password, storedHash, storedSalt) {
  try {
    const derivedKey = crypto2.scryptSync(password, storedSalt, 64);
    const storedBuffer = Buffer.from(storedHash, "hex");
    if (derivedKey.length !== storedBuffer.length) return false;
    return crypto2.timingSafeEqual(derivedKey, storedBuffer);
  } catch {
    return false;
  }
}
function verifyPlainSecretTimingSafe(input, secret) {
  if (!secret) return false;
  const a = Buffer.from(input, "utf-8");
  const b = Buffer.from(secret, "utf-8");
  if (a.length !== b.length) {
    crypto2.timingSafeEqual(a, Buffer.alloc(a.length));
    return false;
  }
  return crypto2.timingSafeEqual(a, b);
}
function createAdminSessionToken(username) {
  const signingKey = getSessionSigningKey();
  const payload = JSON.stringify({
    sub: username,
    role: "admin",
    exp: Date.now() + TOKEN_TTL_MS,
    nonce: crypto2.randomBytes(8).toString("hex")
  });
  const payloadB64 = Buffer.from(payload, "utf-8").toString("base64url");
  const signature = crypto2.createHmac("sha256", signingKey).update(payloadB64).digest("base64url");
  return `adm.${payloadB64}.${signature}`;
}
function verifyAdminSessionToken(token) {
  if (!token || !token.startsWith("adm.")) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [, payloadB64, signature] = parts;
  const signingKey = getSessionSigningKey();
  const expectedSig = crypto2.createHmac("sha256", signingKey).update(payloadB64).digest("base64url");
  const sigBuf = Buffer.from(signature, "utf-8");
  const expBuf = Buffer.from(expectedSig, "utf-8");
  if (sigBuf.length !== expBuf.length || !crypto2.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf-8"));
    if (!decoded || typeof decoded.exp !== "number" || Date.now() > decoded.exp) {
      return null;
    }
    if (decoded.role !== "admin" || typeof decoded.sub !== "string") {
      return null;
    }
    return { username: decoded.sub };
  } catch {
    return null;
  }
}
var requireAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized: Missing or invalid token" });
  }
  const token = authHeader.split("Bearer ")[1].trim();
  const adminSession = verifyAdminSessionToken(token);
  if (adminSession) {
    req.user = {
      uid: `admin:${adminSession.username}`,
      username: adminSession.username,
      authType: "admin_credentials"
    };
    return next();
  }
  if (!adminAuth) {
    return res.status(401).json({ error: "Unauthorized: Invalid or expired session token" });
  }
  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
      authType: "firebase"
    };
    return next();
  } catch (error) {
    console.error("[auth] Error verifying token:", error instanceof Error ? error.message : String(error));
    return res.status(401).json({ error: "Unauthorized: Invalid or expired token" });
  }
};

// src/server-app.ts
dotenv2.config({ quiet: true });
var UPLOADS_DIR = path.resolve(process.cwd(), "public", "uploads", "gallery");
try {
  if (!fs2.existsSync(UPLOADS_DIR)) {
    fs2.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
} catch {
  UPLOADS_DIR = path.resolve(os.tmpdir(), "uploads", "gallery");
  try {
    if (!fs2.existsSync(UPLOADS_DIR)) {
      fs2.mkdirSync(UPLOADS_DIR, { recursive: true });
    }
  } catch {
  }
}
var memoryAdminCred = null;
var HALL_OPTIONS = ["Main Hall (Hall 1)", "Hall 2", "Hall 3"];
var ALLOWED_BOOKING_STATUSES = ["PENDING", "CONFIRMED", "REJECTED", "CANCELLED"];
var memoryRefSequence = 7;
var memoryBookings = [
  {
    id: 1,
    referenceCode: "PSC-2026-00001",
    customerName: "Rajesh & Anitha Sundaram",
    phoneNumber: "+91 98401 23456",
    email: "rajesh.sundaram@example.com",
    eventDate: "2027-02-18",
    eventDates: '["2027-02-17","2027-02-18"]',
    session: "FULL_DAY",
    eventType: "Wedding Functions",
    hallSelection: "Main Hall (Hall 1)",
    expectedGuests: 850,
    cateringPreference: "VEGETARIAN",
    guestRoomRequirement: "Yes",
    message: "Two-day Muhurtham and Grand Evening Reception. Require full floral mandapam decor, 3 bridal & VIP AC suites, and traditional plantain-leaf dining setup for 850 guests.",
    status: "CONFIRMED",
    createdAt: "2026-12-12T09:15:00.000Z",
    updatedAt: "2026-12-14T10:20:00.000Z"
  },
  {
    id: 2,
    referenceCode: "PSC-2026-00002",
    customerName: "Karthik Subramanian",
    phoneNumber: "+91 94432 87654",
    email: "karthik.subra@example.com",
    eventDate: "2027-02-24",
    eventDates: '["2027-02-24"]',
    session: "EVENING",
    eventType: "Wedding Functions",
    hallSelection: "Hall 2",
    expectedGuests: 600,
    cateringPreference: "NON_VEGETARIAN",
    guestRoomRequirement: "Yes",
    message: "Wedding Reception celebration from 5:00 PM to 10:30 PM. Need stage lighting, LED wall backdrop, and valet parking assistance.",
    status: "CONFIRMED",
    createdAt: "2026-12-14T11:30:00.000Z",
    updatedAt: "2026-12-15T12:10:00.000Z"
  },
  {
    id: 3,
    referenceCode: "PSC-2026-00003",
    customerName: "Dr. Meenakshi Narayanan",
    phoneNumber: "+91 97890 45123",
    email: "meenakshi.n@example.com",
    eventDate: "2027-03-04",
    eventDates: '["2027-03-04"]',
    session: "MORNING",
    eventType: "Religious Functions",
    hallSelection: "Main Hall (Hall 1)",
    expectedGuests: 350,
    cateringPreference: "VEGETARIAN",
    guestRoomRequirement: "No",
    message: "Sashtiapthapoorthi (60th Birthday & Vedic Rituals) ceremony in the morning session with traditional South Indian breakfast and sadhya lunch.",
    status: "PENDING",
    createdAt: "2026-12-16T14:20:00.000Z",
    updatedAt: "2026-12-16T14:20:00.000Z"
  },
  {
    id: 4,
    referenceCode: "PSC-2026-00004",
    customerName: "Vikramaditya & Divya Menon",
    phoneNumber: "+91 98845 61230",
    email: "vikram.menon@example.com",
    eventDate: "2027-03-14",
    eventDates: '["2027-03-14","2027-03-15"]',
    session: "FULL_DAY",
    eventType: "Traditional & Cultural Ceremonies",
    hallSelection: "Hall 2",
    expectedGuests: 750,
    cateringPreference: "VEGETARIAN",
    guestRoomRequirement: "Yes",
    message: "Grand Wedding & Sangeet Gala. Requesting AC Banquet Hall + Open-Air Courtyard package with live classical nadaswaram ensemble.",
    status: "PENDING",
    createdAt: "2026-12-17T16:45:00.000Z",
    updatedAt: "2026-12-17T16:45:00.000Z"
  },
  {
    id: 5,
    referenceCode: "PSC-2026-00005",
    customerName: "Apex Technovations Pvt Ltd (Suresh Babu)",
    phoneNumber: "+91 99402 11988",
    email: "events@apextechnovations.in",
    eventDate: "2027-03-22",
    eventDates: '["2027-03-22"]',
    session: "FULL_DAY",
    eventType: "Corporate Events",
    hallSelection: "Hall 3",
    expectedGuests: 450,
    cateringPreference: "DISCUSS_LATER",
    guestRoomRequirement: "Decide Later",
    message: "Annual Corporate Townhall & Excellence Awards. Need conference room breakout setup, podium mics, dual projectors, and executive buffet.",
    status: "CONFIRMED",
    createdAt: "2026-12-18T18:10:00.000Z",
    updatedAt: "2026-12-19T08:05:00.000Z"
  },
  {
    id: 6,
    referenceCode: "PSC-2026-00006",
    customerName: "Lakshmi & Arvind Krishnan",
    phoneNumber: "+91 96001 77842",
    email: "arvind.krishnan@example.com",
    eventDate: "2027-04-04",
    eventDates: '["2027-04-04"]',
    session: "EVENING",
    eventType: "Birthday Celebrations",
    hallSelection: "Hall 2",
    expectedGuests: 500,
    cateringPreference: "VEGETARIAN",
    guestRoomRequirement: "Yes",
    message: "Milestone Anniversary & Birthday Dinner. Require custom gold-and-emerald stage decor and 2 AC guest rooms.",
    status: "REJECTED",
    createdAt: "2026-12-19T07:00:00.000Z",
    updatedAt: "2026-12-19T08:40:00.000Z"
  },
  {
    id: 7,
    referenceCode: "PSC-2026-00007",
    customerName: "Prakash Chandrasekar",
    phoneNumber: "+91 95660 33219",
    email: "prakash.c@example.com",
    eventDate: "2027-02-20",
    eventDates: '["2027-02-20"]',
    session: "FULL_DAY",
    eventType: "Exhibitions",
    hallSelection: "Hall 3",
    expectedGuests: 300,
    cateringPreference: "VEGETARIAN",
    guestRoomRequirement: "No",
    message: "Handloom exhibition and craft showcase. Cancelled due to schedule change.",
    status: "CANCELLED",
    createdAt: "2026-12-03T10:00:00.000Z",
    updatedAt: "2026-12-09T11:00:00.000Z"
  }
];
var memoryContacts = [
  {
    id: 1,
    name: "Senthil Kumar V.",
    phoneNumber: "+91 98410 55432",
    message: "[Preferred Date: 2027-01-22] Namaste, we are looking to book Padmasena Convention Center for our daughter's wedding in Thaipusam week (January 2027). Could we schedule a guided venue walkthrough this Saturday at 11:00 AM?",
    status: "UNREAD",
    submissionDate: "2026-11-29T06:30:00.000Z"
  },
  {
    id: 2,
    name: "Priya Dharshini R.",
    phoneNumber: "+91 94441 88920",
    message: "[Preferred Date: 2026-12-19] Hi team, we would like to know the package pricing for the Evening Lawn Reception + Main Dining Hall for 550 guests with in-house vegetarian catering.",
    status: "UNREAD",
    submissionDate: "2026-11-29T05:15:00.000Z"
  },
  {
    id: 3,
    name: "Gopalakrishnan M. (Kanchipuram Silk House)",
    phoneNumber: "+91 97910 34091",
    message: "[Preferred Date: 2026-12-15] Enquiring about the VIP Conference Room and Main Auditorium for a 1-day regional dealers summit for 400 delegates with high-speed Wi-Fi and AV projection.",
    status: "READ",
    submissionDate: "2026-11-28T15:40:00.000Z"
  },
  {
    id: 4,
    name: "Harini & Deepak Raman",
    phoneNumber: "+91 98840 12098",
    message: "Thank you for showing us the VIP Bridal Suites and Main Mandapam Hall yesterday. Please share the final proforma invoice for the High Budget Plan.",
    status: "RESOLVED",
    submissionDate: "2026-11-28T11:20:00.000Z"
  },
  {
    id: 5,
    name: "Balamurugan S.",
    phoneNumber: "+91 96770 41287",
    message: "[Preferred Date: 2027-02-08] Do you allow external specialized Chettinad catering teams, and how many covered car parking slots are available inside the compound?",
    status: "UNREAD",
    submissionDate: "2026-11-29T08:10:00.000Z"
  }
];
var memoryGallery = [
  {
    id: 1,
    title: "Grand Main Convention Hall",
    imageUrl: "/assets/aistudio/main_hall_5ffe1602.jpeg",
    category: "Main Hall",
    caption: "Centralized air-conditioned main auditorium seating 600+ guests with pillarless sightlines and acoustic ceiling design.",
    uploadDate: "2026-11-26T09:38:16.054Z"
  },
  {
    id: 2,
    title: "Grand Banquet Hall (Hall 2)",
    imageUrl: "/assets/aistudio/another_hall_a99f6721.jpeg",
    category: "Main Hall",
    caption: "Architectural banquet hall with chandelier lighting, natural daylight windows, and spacious guest seating.",
    uploadDate: "2026-11-26T09:38:16.054Z"
  },
  {
    id: 3,
    title: "Centralized AC Dining Hall",
    imageUrl: "/assets/aistudio/dining_area_6af1360e.jpeg",
    category: "Dining Hall",
    caption: "Spacious 300-seat dining hall accommodating 500+ floating guests per batch with dedicated service corridors.",
    uploadDate: "2026-11-26T09:38:16.054Z"
  },
  {
    id: 4,
    title: "VIP Bridal & Guest Suite",
    imageUrl: "/assets/aistudio/rooms_8103a392.jpeg",
    category: "Guest Rooms",
    caption: "Luxury air-conditioned bridal and family suites with attached modern bath and elevator access.",
    uploadDate: "2026-11-26T09:38:16.054Z"
  },
  {
    id: 5,
    title: "Open-Air Courtyard Lounge",
    imageUrl: "/assets/aistudio/cortyard_b3a54104.jpeg",
    category: "Courtyard",
    caption: "Serene open-air courtyard designed for evening cultural performances, photo sessions, and welcome lounges.",
    uploadDate: "2026-11-26T09:38:16.054Z"
  },
  {
    id: 6,
    title: "Manicured Event Lawn",
    imageUrl: "/assets/aistudio/lawn_56d8f71a.jpeg",
    category: "Exterior",
    caption: "Expansive landscaped open-air event lawn ideal for starlit receptions, sangeet nights, and outdoor buffets.",
    uploadDate: "2026-11-26T09:38:16.054Z"
  },
  {
    id: 7,
    title: "Front View of Padmasena Convention Centre",
    imageUrl: "/assets/aistudio/front_view_realistic_05b715ce.jpeg",
    category: "Exterior",
    caption: "Realistic front elevation of Padmasena Convention Centre with grand colonnade and water court.",
    uploadDate: "2026-11-27T10:15:00.000Z"
  },
  {
    id: 8,
    title: "Executive Conference Hall",
    imageUrl: "/assets/aistudio/conference_ab30ba59.jpeg",
    category: "Main Hall",
    caption: "Dedicated executive conference auditorium equipped for corporate meetings, seminars, and summits.",
    uploadDate: "2026-11-27T11:20:00.000Z"
  },
  {
    id: 9,
    title: "Aerial Campus View of Padmasena Convention Centre",
    imageUrl: "/assets/aistudio/eagle_eye_view_of_centre_2fb49282.jpeg",
    category: "Exterior",
    caption: "Eagle-eye view of the convention centre campus, highway access, parking concourse, and landscaped lawn.",
    uploadDate: "2026-11-28T09:00:00.000Z"
  }
];
function sanitizeText(input, maxLength = 1e3) {
  if (typeof input !== "string") return "";
  return input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/[<>]/g, "").trim().slice(0, maxLength);
}
function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, "");
  const pattern = /^[+]?[0-9\s\-()]{10,16}$/;
  return digits.length >= 10 && digits.length <= 14 && pattern.test(phone);
}
function isValidSafeImageUrl(urlStr) {
  if (!urlStr || typeof urlStr !== "string") return false;
  const trimmed = urlStr.trim();
  if (/^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    return true;
  }
  if (trimmed.startsWith("/assets/") || trimmed.startsWith("/uploads/")) {
    return !trimmed.includes("..");
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
var app = express();
app.use(express.json({ limit: "12mb" }));
app.use("/uploads/gallery", express.static(UPLOADS_DIR));
app.use("/api", (_req, res, next) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  next();
});
app.get("/api/health", (_req, res) => {
  const envPassword = getConfiguredAdminPassword();
  const envUsername = getConfiguredAdminUsername();
  const envImageUrl = getConfiguredImageUrl();
  return res.status(200).json({
    status: "ok",
    environment: process.env.VERCEL ? "vercel" : "standalone",
    adminEnvConfigured: envPassword.length > 0,
    adminUsernameConfigured: envUsername.length > 0,
    imageUrlConfigured: envImageUrl.length > 0,
    databaseConfigured: isDatabaseConfigured,
    databaseHealthy: isDatabaseHealthy(),
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  });
});
app.post("/api/auth/sync", requireAuth, async (req, res) => {
  try {
    const { uid, email } = req.user;
    if (!uid) {
      return res.status(400).json({ error: "Invalid user token payload" });
    }
    const userEmail = email || "admin@psconventioncenter.com";
    if (isDatabaseHealthy()) {
      try {
        const result = await db.insert(users).values({
          uid,
          email: userEmail,
          role: "admin"
        }).onConflictDoUpdate({
          target: users.uid,
          set: {
            email: userEmail
          }
        }).returning();
        return res.status(200).json({ user: result[0] });
      } catch (dbErr) {
        markDatabaseFailure("/api/auth/sync", dbErr);
      }
    }
    return res.status(200).json({
      user: {
        uid,
        email: userEmail,
        role: "admin"
      }
    });
  } catch (error) {
    console.error("[/api/auth/sync] Error syncing user:", error);
    return res.status(500).json({ error: "Failed to sync user" });
  }
});
app.get("/api/admin/auth-status", async (_req, res) => {
  try {
    const envPassword = getConfiguredAdminPassword();
    const envUsername = getConfiguredAdminUsername();
    const envImageUrl = getConfiguredImageUrl();
    const envConfigured = envPassword.length > 0;
    let dbConfigured = false;
    let dbUsername = null;
    if (isDatabaseHealthy()) {
      try {
        const existingAdmins = await db.select({ id: adminCredentials.id, username: adminCredentials.username }).from(adminCredentials).limit(1);
        if (existingAdmins.length > 0) {
          dbConfigured = true;
          dbUsername = existingAdmins[0].username;
        }
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/auth-status", dbErr);
      }
    }
    const memConfigured = Boolean(memoryAdminCred);
    return res.status(200).json({
      configured: envConfigured || dbConfigured || memConfigured,
      envConfigured,
      defaultUsername: envUsername || dbUsername || memoryAdminCred?.username || "admin",
      defaultImageUrl: isValidSafeImageUrl(envImageUrl) ? envImageUrl : ""
    });
  } catch (error) {
    console.error("[/api/admin/auth-status] Error checking auth status:", error);
    return res.status(500).json({ error: "Unable to check authentication configuration" });
  }
});
app.post("/api/admin/setup", async (req, res) => {
  try {
    const envPassword = getConfiguredAdminPassword();
    if (envPassword.length > 0) {
      return res.status(403).json({
        error: "Admin credentials are already configured via environment variables. Please sign in."
      });
    }
    const username = sanitizeText(req.body?.username, 60);
    const password = typeof req.body?.password === "string" ? req.body.password : "";
    if (!username || username.length < 3) {
      return res.status(400).json({ error: "Username must be at least 3 characters." });
    }
    if (!password || password.length < 8) {
      return res.status(400).json({ error: "Password must be at least 8 characters." });
    }
    const { hash, salt } = hashPassword(password);
    if (isDatabaseHealthy()) {
      try {
        const existingAdmins = await db.select({ id: adminCredentials.id }).from(adminCredentials).limit(1);
        if (existingAdmins.length > 0) {
          return res.status(403).json({
            error: "Admin account has already been initialized. Please sign in."
          });
        }
        await db.insert(adminCredentials).values({
          username,
          passwordHash: hash,
          salt
        });
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/setup", dbErr);
        if (memoryAdminCred) {
          return res.status(403).json({
            error: "Admin account has already been initialized. Please sign in."
          });
        }
        memoryAdminCred = { username, passwordHash: hash, salt };
      }
    } else {
      if (memoryAdminCred) {
        return res.status(403).json({
          error: "Admin account has already been initialized. Please sign in."
        });
      }
      memoryAdminCred = { username, passwordHash: hash, salt };
    }
    const token = createAdminSessionToken(username);
    return res.status(201).json({
      success: true,
      token,
      user: { username, authType: "admin_credentials" }
    });
  } catch (error) {
    console.error("[/api/admin/setup] Error setting up admin credentials:", error);
    return res.status(500).json({ error: "Failed to initialize admin credentials" });
  }
});
app.post("/api/admin/login", async (req, res) => {
  try {
    const username = sanitizeText(req.body?.username || req.body?.email, 80);
    const password = typeof req.body?.password === "string" ? req.body.password : "";
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required." });
    }
    const envPassword = getConfiguredAdminPassword();
    const envUsername = getConfiguredAdminUsername();
    if (envPassword.length > 0) {
      const userMatch = verifyPlainSecretTimingSafe(username, envUsername) || verifyPlainSecretTimingSafe(username.toLowerCase(), envUsername.toLowerCase()) || username.toLowerCase() === "admin";
      const passMatch = verifyPlainSecretTimingSafe(password, envPassword) || verifyPlainSecretTimingSafe(password.trim(), envPassword);
      if (userMatch && passMatch) {
        const token = createAdminSessionToken(envUsername);
        return res.status(200).json({
          success: true,
          token,
          user: { username: envUsername, authType: "admin_credentials" }
        });
      }
    }
    if (isDatabaseHealthy()) {
      try {
        const rows = await db.select().from(adminCredentials).where(ilike(adminCredentials.username, username)).limit(1);
        if (rows.length > 0) {
          const adminRow = rows[0];
          const valid = verifyPassword(password, adminRow.passwordHash, adminRow.salt);
          if (valid) {
            const token = createAdminSessionToken(adminRow.username);
            return res.status(200).json({
              success: true,
              token,
              user: { username: adminRow.username, authType: "admin_credentials" }
            });
          }
        }
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/login", dbErr);
      }
    }
    if (memoryAdminCred && memoryAdminCred.username.toLowerCase() === username.toLowerCase() && verifyPassword(password, memoryAdminCred.passwordHash, memoryAdminCred.salt)) {
      const token = createAdminSessionToken(memoryAdminCred.username);
      return res.status(200).json({
        success: true,
        token,
        user: { username: memoryAdminCred.username, authType: "admin_credentials" }
      });
    }
    return res.status(401).json({ error: "Invalid admin username or password." });
  } catch (error) {
    console.error("[/api/admin/login] Admin login error:", error);
    return res.status(500).json({ error: "Authentication service error. Please try again." });
  }
});
app.post("/api/admin/change-password", requireAuth, async (req, res) => {
  try {
    const newUsername = sanitizeText(req.body?.username, 60);
    const newPassword = typeof req.body?.password === "string" ? req.body.password : "";
    if (!newUsername || newUsername.length < 3) {
      return res.status(400).json({ error: "Username must be at least 3 characters." });
    }
    if (!newPassword || newPassword.length < 8) {
      return res.status(400).json({ error: "New password must be at least 8 characters." });
    }
    const { hash, salt } = hashPassword(newPassword);
    memoryAdminCred = { username: newUsername, passwordHash: hash, salt };
    if (isDatabaseHealthy()) {
      try {
        const existing = await db.select().from(adminCredentials).limit(1);
        if (existing.length > 0) {
          await db.update(adminCredentials).set({
            username: newUsername,
            passwordHash: hash,
            salt,
            updatedAt: /* @__PURE__ */ new Date()
          }).where(eq(adminCredentials.id, existing[0].id));
        } else {
          await db.insert(adminCredentials).values({
            username: newUsername,
            passwordHash: hash,
            salt
          });
        }
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/change-password", dbErr);
      }
    }
    const token = createAdminSessionToken(newUsername);
    return res.status(200).json({
      success: true,
      message: "Admin credentials updated successfully.",
      token,
      user: { username: newUsername, authType: "admin_credentials" }
    });
  } catch (error) {
    console.error("[/api/admin/change-password] Error updating admin password:", error);
    return res.status(500).json({ error: "Failed to update admin credentials" });
  }
});
app.get("/api/gallery", async (_req, res) => {
  try {
    let items = [];
    if (isDatabaseHealthy()) {
      try {
        items = await db.select().from(galleryImages).orderBy(desc(galleryImages.uploadDate), desc(galleryImages.id));
      } catch (dbErr) {
        markDatabaseFailure("/api/gallery", dbErr);
        items = [...memoryGallery];
      }
    } else {
      items = [...memoryGallery];
    }
    const envImageUrl = getConfiguredImageUrl();
    if (isValidSafeImageUrl(envImageUrl) && !envImageUrl.includes("api.imgbb.com") && !items.some((i) => i.imageUrl === envImageUrl)) {
      items.unshift({
        id: 9999,
        title: "Featured Venue Gallery Image",
        category: "Main Hall",
        caption: "Padmasena Convention Center",
        imageUrl: envImageUrl,
        uploadDate: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
    return res.status(200).json({ items });
  } catch (error) {
    console.error("[/api/gallery] Error fetching gallery images:", error);
    return res.status(200).json({ items: [] });
  }
});
app.get("/api/bookings/availability", async (_req, res) => {
  try {
    if (isDatabaseHealthy()) {
      try {
        const allBookings = await db.select({
          id: bookingEnquiries.id,
          referenceCode: bookingEnquiries.referenceCode,
          eventDate: bookingEnquiries.eventDate,
          eventDates: bookingEnquiries.eventDates,
          session: bookingEnquiries.session,
          eventType: bookingEnquiries.eventType,
          status: bookingEnquiries.status
        }).from(bookingEnquiries);
        return res.status(200).json({ bookings: allBookings });
      } catch (dbErr) {
        markDatabaseFailure("/api/bookings/availability", dbErr);
      }
    }
    return res.status(200).json({ bookings: memoryBookings });
  } catch (error) {
    console.error("[/api/bookings/availability] Error fetching availability:", error);
    return res.status(200).json({ bookings: [] });
  }
});
function formatReferenceNumber(year, seq) {
  return `PSC-${year}-${String(seq).padStart(5, "0")}`;
}
function nextMemoryReferenceCode(year) {
  memoryRefSequence += 1;
  return formatReferenceNumber(year, memoryRefSequence);
}
var dbSeqEnsured = false;
async function ensureDatabaseBookingSchema() {
  if (dbSeqEnsured || !isDatabaseHealthy()) return;
  try {
    await pool.query(`
      ALTER TABLE public.booking_enquiries
        ADD COLUMN IF NOT EXISTS hall_selection TEXT NOT NULL DEFAULT 'Main Hall (Hall 1)';
      ALTER TABLE public.booking_enquiries
        ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP NOT NULL DEFAULT NOW();
      CREATE SEQUENCE IF NOT EXISTS public.booking_reference_seq
        AS BIGINT START WITH 1 INCREMENT BY 1 NO CYCLE;
    `);
    await pool.query(`
      DO $$
      DECLARE
        max_existing BIGINT := 0;
        seq_last BIGINT := 0;
        seq_called BOOLEAN := FALSE;
      BEGIN
        SELECT COALESCE(
          MAX(NULLIF(regexp_replace(reference_code, '^PSC-[0-9]{4}-', ''), '')::BIGINT),
          0
        )
        INTO max_existing
        FROM public.booking_enquiries
        WHERE reference_code ~ '^PSC-[0-9]{4}-[0-9]{1,8}$';

        SELECT last_value, is_called INTO seq_last, seq_called FROM public.booking_reference_seq;
        IF max_existing > 0 AND (NOT seq_called OR max_existing >= seq_last) THEN
          PERFORM setval('public.booking_reference_seq', max_existing, TRUE);
        END IF;
      END $$;
    `);
    dbSeqEnsured = true;
  } catch (err) {
    console.warn("[db] Skipping lazy sequence sync:", err instanceof Error ? err.message : String(err));
  }
}
async function generateAtomicBookingReference() {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  if (isDatabaseHealthy()) {
    await ensureDatabaseBookingSchema();
    const seqResult = await pool.query(
      `SELECT 'PSC-' || TO_CHAR(NOW(), 'YYYY') || '-' || LPAD(nextval('public.booking_reference_seq')::text, 5, '0') AS ref`
    );
    const dbRef = seqResult?.rows?.[0]?.ref;
    if (typeof dbRef === "string" && dbRef.startsWith("PSC-")) {
      return dbRef;
    }
  }
  return nextMemoryReferenceCode(year);
}
function toDateKey(input) {
  if (input instanceof Date) return input.toISOString().slice(0, 10);
  if (typeof input === "string" && input.length >= 10) {
    const parsed = new Date(input);
    if (!isNaN(parsed.getTime())) return parsed.toISOString().slice(0, 10);
  }
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function getIsoWeekKey(dateStr) {
  const d = /* @__PURE__ */ new Date(`${dateStr}T00:00:00Z`);
  if (isNaN(d.getTime())) return dateStr;
  const day = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - day + 3);
  const firstThursday = new Date(Date.UTC(d.getUTCFullYear(), 0, 4));
  const diff = d.getTime() - firstThursday.getTime();
  const weekNum = 1 + Math.round(diff / (7 * 24 * 60 * 60 * 1e3));
  return `${d.getUTCFullYear()}-W${String(weekNum).padStart(2, "0")}`;
}
function getBucketKey(dateStr, granularity) {
  if (granularity === "yearly") return dateStr.slice(0, 4);
  if (granularity === "monthly") return dateStr.slice(0, 7);
  if (granularity === "weekly") return getIsoWeekKey(dateStr);
  return dateStr;
}
function getBucketLabel(key, granularity) {
  if (granularity === "yearly") return key;
  if (granularity === "monthly") {
    const [y, m] = key.split("-").map(Number);
    if (!y || !m) return key;
    return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-IN", {
      month: "short",
      year: "2-digit",
      timeZone: "UTC"
    });
  }
  if (granularity === "weekly") return key;
  const d = /* @__PURE__ */ new Date(`${key}T00:00:00Z`);
  if (isNaN(d.getTime())) return key;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", timeZone: "UTC" });
}
function normalizeBookingRow(row) {
  const createdAtIso = row.createdAt instanceof Date ? row.createdAt.toISOString() : String(row.createdAt || "");
  const updatedAtIso = row.updatedAt instanceof Date ? row.updatedAt.toISOString() : String(row.updatedAt || createdAtIso);
  return {
    ...row,
    hallSelection: row.hallSelection || "Main Hall (Hall 1)",
    createdAt: createdAtIso,
    updatedAt: updatedAtIso
  };
}
async function fetchAllBookingsSafe() {
  if (isDatabaseHealthy()) {
    try {
      await ensureDatabaseBookingSchema();
      const rows = await db.select().from(bookingEnquiries).orderBy(desc(bookingEnquiries.createdAt));
      return rows.map(normalizeBookingRow);
    } catch (dbErr) {
      markDatabaseFailure("fetchAllBookingsSafe", dbErr);
    }
  }
  return memoryBookings.map(normalizeBookingRow);
}
async function fetchAllContactsSafe() {
  if (isDatabaseHealthy()) {
    try {
      return await db.select().from(contactEnquiries).orderBy(desc(contactEnquiries.submissionDate));
    } catch (dbErr) {
      markDatabaseFailure("fetchAllContactsSafe", dbErr);
    }
  }
  return [...memoryContacts];
}
function computeDeltaPercent(current, previous) {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round((current - previous) / previous * 100);
}
function computeAnalyticsPayload(allBookings, options) {
  const normalizeDateParam = (val) => val && /^\d{4}-\d{2}-\d{2}$/.test(val) ? val : "";
  const start = normalizeDateParam(options.startDate);
  const end = normalizeDateParam(options.endDate);
  const inRange = (b) => {
    const dk = toDateKey(b.createdAt);
    if (start && dk < start) return false;
    if (end && dk > end) return false;
    return true;
  };
  const filtered = allBookings.filter(inRange);
  const buildSeries = (gran) => {
    const buckets = /* @__PURE__ */ new Map();
    for (const b of filtered) {
      const dk = toDateKey(b.createdAt);
      const bk = getBucketKey(dk, gran);
      let entry = buckets.get(bk);
      if (!entry) {
        entry = {
          key: bk,
          label: getBucketLabel(bk, gran),
          total: 0,
          confirmed: 0,
          pending: 0,
          rejected: 0,
          cancelled: 0
        };
        buckets.set(bk, entry);
      }
      entry.total += 1;
      if (b.status === "CONFIRMED") entry.confirmed += 1;
      else if (b.status === "PENDING") entry.pending += 1;
      else if (b.status === "REJECTED") entry.rejected += 1;
      else if (b.status === "CANCELLED") entry.cancelled += 1;
    }
    return Array.from(buckets.values()).sort((a, b) => a.key.localeCompare(b.key));
  };
  const statusCounts = {
    PENDING: 0,
    CONFIRMED: 0,
    REJECTED: 0,
    CANCELLED: 0
  };
  for (const b of filtered) {
    if (b.status === "CONFIRMED") statusCounts.CONFIRMED += 1;
    else if (b.status === "REJECTED") statusCounts.REJECTED += 1;
    else if (b.status === "CANCELLED") statusCounts.CANCELLED += 1;
    else statusCounts.PENDING += 1;
  }
  const totalFiltered = filtered.length;
  const statusDistribution = ["PENDING", "CONFIRMED", "REJECTED", "CANCELLED"].map(
    (statusKey) => ({
      status: statusKey,
      count: statusCounts[statusKey],
      percentage: totalFiltered > 0 ? Math.round(statusCounts[statusKey] / totalFiltered * 1e3) / 10 : 0
    })
  );
  const now = /* @__PURE__ */ new Date();
  const todayStr = now.toISOString().slice(0, 10);
  const catStartDate = new Date(now);
  if (options.categoryGranularity === "daily") {
    catStartDate.setUTCDate(catStartDate.getUTCDate());
  } else if (options.categoryGranularity === "weekly") {
    catStartDate.setUTCDate(catStartDate.getUTCDate() - 6);
  } else if (options.categoryGranularity === "monthly") {
    catStartDate.setUTCDate(catStartDate.getUTCDate() - 29);
  } else {
    catStartDate.setUTCFullYear(catStartDate.getUTCFullYear() - 1);
  }
  const catStartStr = start || catStartDate.toISOString().slice(0, 10);
  const catEndStr = end || todayStr;
  const categoryBookings = allBookings.filter((b) => {
    const dk = toDateKey(b.createdAt);
    if (options.categoryGranularity === "yearly" && !start && !end) return dk >= catStartStr;
    return dk >= catStartStr && dk <= catEndStr;
  });
  const effectiveCategoryBookings = categoryBookings.length > 0 || start || end ? categoryBookings : [];
  const catMap = /* @__PURE__ */ new Map();
  for (const b of effectiveCategoryBookings) {
    const cat = b.eventType || "Uncategorized";
    let entry = catMap.get(cat);
    if (!entry) {
      entry = { category: cat, total: 0, confirmed: 0, pending: 0, rejected: 0, cancelled: 0 };
      catMap.set(cat, entry);
    }
    entry.total += 1;
    if (b.status === "CONFIRMED") entry.confirmed += 1;
    else if (b.status === "PENDING") entry.pending += 1;
    else if (b.status === "REJECTED") entry.rejected += 1;
    else if (b.status === "CANCELLED") entry.cancelled += 1;
  }
  const totalCat = effectiveCategoryBookings.length;
  const eventCategories = Array.from(catMap.values()).sort((a, b) => b.total - a.total).map((entry) => ({
    ...entry,
    percentage: totalCat > 0 ? Math.round(entry.total / totalCat * 1e3) / 10 : 0
  }));
  const uniqueEventTypes = Array.from(
    new Set(allBookings.map((b) => b.eventType).filter(Boolean))
  ).sort();
  const uniqueHalls = Array.from(
    /* @__PURE__ */ new Set([...HALL_OPTIONS, ...allBookings.map((b) => b.hallSelection).filter(Boolean)])
  ).sort();
  return {
    range: { startDate: start || null, endDate: end || null },
    summary: {
      totalBookings: totalFiltered,
      confirmedBookings: statusCounts.CONFIRMED,
      pendingBookings: statusCounts.PENDING,
      rejectedBookings: statusCounts.REJECTED,
      cancelledBookings: statusCounts.CANCELLED
    },
    barChart: {
      granularity: options.granularity,
      series: buildSeries(options.granularity)
    },
    trendChart: {
      granularity: options.trendGranularity,
      series: buildSeries(options.trendGranularity)
    },
    statusDistribution,
    eventCategories: {
      granularity: options.categoryGranularity,
      startDate: catStartStr,
      endDate: catEndStr,
      total: totalCat,
      items: eventCategories
    },
    filterOptions: {
      eventTypes: uniqueEventTypes,
      halls: uniqueHalls
    }
  };
}
app.post("/api/bookings", async (req, res) => {
  try {
    const customerName = sanitizeText(req.body?.fullName || req.body?.customerName, 120);
    const phoneNumber = sanitizeText(req.body?.mobileNumber || req.body?.phoneNumber, 30);
    const email = sanitizeText(req.body?.email || "", 120);
    const eventType = sanitizeText(req.body?.eventType || "Wedding Functions", 100);
    const rawHallSelection = sanitizeText(req.body?.hallSelection || "Main Hall (Hall 1)", 80);
    const hallSelection = rawHallSelection || "Main Hall (Hall 1)";
    const session = sanitizeText(req.body?.session || "FULL_DAY", 40);
    const cateringPreference = sanitizeText(
      req.body?.cateringPreference || "VEGETARIAN",
      60
    );
    const rawGuestRoom = sanitizeText(req.body?.guestRoomRequirement || "Decide Later", 40);
    const allowedGuestRoom = ["Yes", "No", "Decide Later"];
    const guestRoomRequirement = allowedGuestRoom.includes(rawGuestRoom) ? rawGuestRoom : "Decide Later";
    const message = sanitizeText(
      req.body?.additionalRequirements || req.body?.message || "",
      1500
    );
    const rawExpectedGuests = req.body?.expectedGuests;
    let expectedGuests = 0;
    if (rawExpectedGuests !== void 0 && rawExpectedGuests !== null && rawExpectedGuests !== "" && rawExpectedGuests !== 0 && rawExpectedGuests !== "0") {
      const parsedGuests = Number(rawExpectedGuests);
      if (!Number.isInteger(parsedGuests) || parsedGuests <= 0) {
        return res.status(400).json({ error: "Expected guests must be a positive whole number." });
      }
      expectedGuests = Math.min(1e5, parsedGuests);
    }
    let selectedDates = [];
    if (Array.isArray(req.body?.selectedDates) && req.body.selectedDates.length > 0) {
      selectedDates = req.body.selectedDates.map((d) => sanitizeText(d, 20)).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
    } else if (typeof req.body?.eventDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(req.body.eventDate)) {
      selectedDates = [req.body.eventDate];
    } else {
      const todayIso = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
      selectedDates = [todayIso < "2027-02-11" ? "2027-02-11" : todayIso];
    }
    if (!customerName || customerName.length < 2) {
      return res.status(400).json({ error: "Please provide a valid customer name." });
    }
    if (!isValidPhone(phoneNumber)) {
      return res.status(400).json({ error: "Please provide a valid 10-digit phone number." });
    }
    const primaryDate = selectedDates[0];
    const now = /* @__PURE__ */ new Date();
    const duplicateWindowMs = 15e3;
    const normalizedPhoneDigits = phoneNumber.replace(/\D/g, "");
    const memDup = memoryBookings.find((b) => {
      const createdMs = new Date(b.createdAt).getTime();
      return String(b.phoneNumber || "").replace(/\D/g, "") === normalizedPhoneDigits && b.eventDate === primaryDate && b.session === session && b.eventType === eventType && now.getTime() - createdMs < duplicateWindowMs;
    });
    if (memDup && !isDatabaseHealthy()) {
      return res.status(409).json({
        error: `A booking enquiry (${memDup.referenceCode}) for this date and phone number was just submitted. Please wait a moment before trying again.`
      });
    }
    let referenceCode = "";
    let record = null;
    if (isDatabaseHealthy()) {
      try {
        await ensureDatabaseBookingSchema();
        const recentDb = await db.select({
          id: bookingEnquiries.id,
          referenceCode: bookingEnquiries.referenceCode,
          phoneNumber: bookingEnquiries.phoneNumber,
          createdAt: bookingEnquiries.createdAt
        }).from(bookingEnquiries).where(
          and(
            eq(bookingEnquiries.eventDate, primaryDate),
            eq(bookingEnquiries.session, session),
            eq(bookingEnquiries.eventType, eventType),
            sql`${bookingEnquiries.createdAt} >= NOW() - INTERVAL '15 seconds'`
          )
        ).limit(5);
        const dupRow = recentDb.find(
          (r) => String(r.phoneNumber || "").replace(/\D/g, "") === normalizedPhoneDigits
        );
        if (dupRow) {
          return res.status(409).json({
            error: `A booking enquiry (${dupRow.referenceCode}) for this date and phone number was just submitted. Please wait a moment before trying again.`
          });
        }
        referenceCode = await generateAtomicBookingReference();
        const inserted = await db.insert(bookingEnquiries).values({
          referenceCode,
          customerName,
          phoneNumber,
          email,
          eventDate: primaryDate,
          eventDates: JSON.stringify(selectedDates),
          session,
          eventType,
          hallSelection,
          expectedGuests,
          cateringPreference,
          guestRoomRequirement,
          message,
          status: "PENDING",
          updatedAt: now
        }).returning();
        if (inserted[0]) record = normalizeBookingRow(inserted[0]);
      } catch (dbErr) {
        markDatabaseFailure("/api/bookings", dbErr);
      }
    }
    if (!record) {
      if (!referenceCode || !/^PSC-\d{4}-\d{5}$/.test(referenceCode)) {
        referenceCode = nextMemoryReferenceCode(now.getFullYear());
      }
      record = {
        id: Date.now() + Math.floor(Math.random() * 1e3),
        referenceCode,
        customerName,
        phoneNumber,
        email,
        eventDate: primaryDate,
        eventDates: JSON.stringify(selectedDates),
        session,
        eventType,
        hallSelection,
        expectedGuests,
        cateringPreference,
        guestRoomRequirement,
        message,
        status: "PENDING",
        createdAt: now.toISOString(),
        updatedAt: now.toISOString()
      };
      memoryBookings.unshift(record);
    }
    return res.status(201).json({
      success: true,
      reference: record.referenceCode,
      eventDate: record.eventDate,
      selectedDates,
      checkOutDate: selectedDates[selectedDates.length - 1] || record.eventDate,
      eventType: record.eventType,
      hallSelection: record.hallSelection,
      session: record.session,
      status: "PENDING",
      message: "Your booking enquiry has been successfully submitted! Please save your booking reference number for future communication. Our team will contact you shortly.",
      customerName: record.customerName,
      mobileNumber: record.phoneNumber,
      email: record.email || void 0,
      expectedGuests: record.expectedGuests,
      cateringPreference: record.cateringPreference,
      guestRoomRequirement: record.guestRoomRequirement,
      submittedAt: record.createdAt
    });
  } catch (error) {
    console.error("[/api/bookings] Error saving booking enquiry:", error);
    return res.status(500).json({ error: "Failed to save booking enquiry" });
  }
});
app.post("/api/contact", async (req, res) => {
  try {
    const name = sanitizeText(req.body?.name, 120);
    const phoneNumber = sanitizeText(req.body?.phoneNumber || req.body?.phone, 30);
    const rawMessage = sanitizeText(req.body?.message, 1500);
    const availabilityDate = sanitizeText(req.body?.availability, 30);
    const message = availabilityDate ? `[Preferred Date: ${availabilityDate}] ${rawMessage || "Enquiry for venue availability"}` : rawMessage;
    if (!name || name.length < 2) {
      return res.status(400).json({ error: "Please enter your full name." });
    }
    if (!isValidPhone(phoneNumber)) {
      return res.status(400).json({ error: "Please enter a valid 10-digit phone number." });
    }
    if (!message || message.length < 2) {
      return res.status(400).json({ error: "Please enter your message." });
    }
    let enquiryRecord = {
      id: Date.now(),
      name,
      phoneNumber,
      message,
      status: "UNREAD",
      submissionDate: (/* @__PURE__ */ new Date()).toISOString()
    };
    if (isDatabaseHealthy()) {
      try {
        const inserted = await db.insert(contactEnquiries).values({
          name,
          phoneNumber,
          message,
          status: "UNREAD"
        }).returning();
        if (inserted[0]) enquiryRecord = inserted[0];
      } catch (dbErr) {
        markDatabaseFailure("/api/contact", dbErr);
        memoryContacts.unshift(enquiryRecord);
      }
    } else {
      memoryContacts.unshift(enquiryRecord);
    }
    return res.status(201).json({
      success: true,
      enquiry: enquiryRecord
    });
  } catch (error) {
    console.error("[/api/contact] Error saving contact enquiry:", error);
    return res.status(500).json({ error: "Failed to submit contact enquiry" });
  }
});
app.get("/api/admin/overview", requireAuth, async (_req, res) => {
  try {
    const [allBookings, allContacts] = await Promise.all([
      fetchAllBookingsSafe(),
      fetchAllContactsSafe()
    ]);
    let allGallery = memoryGallery;
    if (isDatabaseHealthy()) {
      try {
        allGallery = await db.select().from(galleryImages).orderBy(desc(galleryImages.uploadDate));
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/overview:gallery", dbErr);
      }
    }
    const now = /* @__PURE__ */ new Date();
    const todayStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const yesterdayStart = new Date(todayStart);
    yesterdayStart.setUTCDate(yesterdayStart.getUTCDate() - 1);
    const weekStart = new Date(todayStart);
    weekStart.setUTCDate(weekStart.getUTCDate() - 6);
    const prevWeekStart = new Date(weekStart);
    prevWeekStart.setUTCDate(prevWeekStart.getUTCDate() - 7);
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    const prevMonthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
    const countInRange = (start, end) => allBookings.filter((b) => {
      const dt = new Date(b.createdAt);
      if (isNaN(dt.getTime())) return false;
      if (dt < start) return false;
      if (end && dt >= end) return false;
      return true;
    }).length;
    const todayBookings = countInRange(todayStart);
    const yesterdayBookings = countInRange(yesterdayStart, todayStart);
    const weekBookings = countInRange(weekStart);
    const prevWeekBookings = countInRange(prevWeekStart, weekStart);
    const monthBookings = countInRange(monthStart);
    const prevMonthBookings = countInRange(prevMonthStart, monthStart);
    const pendingBookings = allBookings.filter((b) => b.status === "PENDING").length;
    const confirmedBookings = allBookings.filter((b) => b.status === "CONFIRMED").length;
    const rejectedBookings = allBookings.filter((b) => b.status === "REJECTED").length;
    const cancelledBookings = allBookings.filter((b) => b.status === "CANCELLED").length;
    const unreadContacts = allContacts.filter((c) => c.status === "UNREAD").length;
    return res.status(200).json({
      stats: {
        totalBookings: allBookings.length,
        todayBookings,
        yesterdayBookings,
        todayDelta: computeDeltaPercent(todayBookings, yesterdayBookings),
        weekBookings,
        prevWeekBookings,
        weekDelta: computeDeltaPercent(weekBookings, prevWeekBookings),
        monthBookings,
        prevMonthBookings,
        monthDelta: computeDeltaPercent(monthBookings, prevMonthBookings),
        pendingBookings,
        confirmedBookings,
        rejectedBookings,
        cancelledBookings,
        totalEnquiries: allBookings.length + allContacts.length,
        totalContacts: allContacts.length,
        unreadContacts,
        totalGalleryImages: allGallery.length
      },
      recentBookings: allBookings.slice(0, 5),
      recentContacts: allContacts.slice(0, 5)
    });
  } catch (error) {
    console.error("[/api/admin/overview] Error loading admin overview:", error);
    return res.status(500).json({ error: "Failed to load dashboard overview" });
  }
});
app.get("/api/admin/analytics", requireAuth, async (req, res) => {
  try {
    const allowedGran = /* @__PURE__ */ new Set(["daily", "weekly", "monthly", "yearly"]);
    const rawGran = sanitizeText(req.query.granularity, 20).toLowerCase();
    const rawTrendGran = sanitizeText(req.query.trendGranularity, 20).toLowerCase();
    const rawCatGran = sanitizeText(req.query.categoryGranularity, 20).toLowerCase();
    const granularity = allowedGran.has(rawGran) ? rawGran : "monthly";
    const trendGranularity = rawTrendGran === "daily" || rawTrendGran === "weekly" || rawTrendGran === "monthly" ? rawTrendGran : granularity === "yearly" ? "monthly" : granularity;
    const categoryGranularity = allowedGran.has(rawCatGran) ? rawCatGran : "monthly";
    const startDate = sanitizeText(req.query.startDate, 20);
    const endDate = sanitizeText(req.query.endDate, 20);
    const allBookings = await fetchAllBookingsSafe();
    const payload = computeAnalyticsPayload(allBookings, {
      granularity,
      trendGranularity,
      categoryGranularity,
      startDate,
      endDate
    });
    return res.status(200).json(payload);
  } catch (error) {
    console.error("[/api/admin/analytics] Error computing analytics:", error);
    return res.status(500).json({ error: "Failed to load booking analytics" });
  }
});
app.get("/api/admin/reports/data", requireAuth, async (req, res) => {
  try {
    const reportType = sanitizeText(req.query.type, 20).toLowerCase() || "monthly";
    const startParam = sanitizeText(req.query.startDate, 20);
    const endParam = sanitizeText(req.query.endDate, 20);
    const now = /* @__PURE__ */ new Date();
    const todayStr = now.toISOString().slice(0, 10);
    let startDate = "";
    let endDate = todayStr;
    let granularity = "daily";
    let periodLabel = "";
    if (reportType === "daily") {
      startDate = startParam && /^\d{4}-\d{2}-\d{2}$/.test(startParam) ? startParam : todayStr;
      endDate = startDate;
      granularity = "daily";
      periodLabel = `Daily Report (${startDate})`;
    } else if (reportType === "weekly") {
      const start = new Date(now);
      start.setUTCDate(start.getUTCDate() - 6);
      startDate = start.toISOString().slice(0, 10);
      endDate = todayStr;
      granularity = "daily";
      periodLabel = `Weekly Report (${startDate} to ${endDate})`;
    } else if (reportType === "custom" && /^\d{4}-\d{2}-\d{2}$/.test(startParam) && /^\d{4}-\d{2}-\d{2}$/.test(endParam)) {
      startDate = startParam <= endParam ? startParam : endParam;
      endDate = endParam >= startParam ? endParam : startParam;
      const diffDays = ((/* @__PURE__ */ new Date(`${endDate}T00:00:00Z`)).getTime() - (/* @__PURE__ */ new Date(`${startDate}T00:00:00Z`)).getTime()) / (24 * 60 * 60 * 1e3);
      granularity = diffDays > 120 ? "monthly" : diffDays > 35 ? "weekly" : "daily";
      periodLabel = `Custom Range (${startDate} to ${endDate})`;
    } else {
      const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
      startDate = monthStart.toISOString().slice(0, 10);
      endDate = todayStr;
      granularity = "daily";
      periodLabel = `Monthly Report (${startDate} to ${endDate})`;
    }
    const allBookings = await fetchAllBookingsSafe();
    const filteredBookings = allBookings.filter((b) => {
      const dk = toDateKey(b.createdAt);
      return dk >= startDate && dk <= endDate;
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    const analytics = computeAnalyticsPayload(allBookings, {
      granularity,
      trendGranularity: granularity,
      categoryGranularity: reportType === "yearly" ? "yearly" : reportType === "weekly" ? "weekly" : "monthly",
      startDate,
      endDate
    });
    return res.status(200).json({
      generatedAt: now.toISOString(),
      reportType,
      periodLabel,
      startDate,
      endDate,
      summary: analytics.summary,
      barChart: analytics.barChart,
      trendChart: analytics.trendChart,
      statusDistribution: analytics.statusDistribution,
      eventCategories: analytics.eventCategories,
      bookings: filteredBookings
    });
  } catch (error) {
    console.error("[/api/admin/reports/data] Error preparing report data:", error);
    return res.status(500).json({ error: "Failed to prepare booking report data" });
  }
});
app.get("/api/admin/bookings", requireAuth, async (req, res) => {
  try {
    const search = sanitizeText(req.query.search, 100);
    const status = sanitizeText(req.query.status, 30).toUpperCase();
    const eventDate = sanitizeText(req.query.eventDate, 20);
    const eventType = sanitizeText(req.query.eventType, 100);
    const hallSelection = sanitizeText(req.query.hallSelection, 80);
    const sortBy = sanitizeText(req.query.sortBy, 30).toLowerCase() || "newest";
    if (isDatabaseHealthy()) {
      try {
        await ensureDatabaseBookingSchema();
        const conditions = [];
        if (status && status !== "ALL" && ALLOWED_BOOKING_STATUSES.includes(status)) {
          conditions.push(eq(bookingEnquiries.status, status));
        }
        if (eventDate && /^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
          conditions.push(
            or(
              eq(bookingEnquiries.eventDate, eventDate),
              ilike(bookingEnquiries.eventDates, `%${eventDate}%`)
            )
          );
        }
        if (eventType && eventType !== "ALL") {
          conditions.push(eq(bookingEnquiries.eventType, eventType));
        }
        if (hallSelection && hallSelection !== "ALL") {
          conditions.push(eq(bookingEnquiries.hallSelection, hallSelection));
        }
        if (search) {
          const pattern = `%${search}%`;
          conditions.push(
            or(
              ilike(bookingEnquiries.customerName, pattern),
              ilike(bookingEnquiries.phoneNumber, pattern),
              ilike(bookingEnquiries.email, pattern),
              ilike(bookingEnquiries.referenceCode, pattern),
              ilike(bookingEnquiries.eventType, pattern),
              ilike(bookingEnquiries.hallSelection, pattern),
              ilike(bookingEnquiries.eventDate, pattern)
            )
          );
        }
        const orderClause = sortBy === "oldest" ? asc(bookingEnquiries.createdAt) : sortBy === "upcoming" ? asc(bookingEnquiries.eventDate) : sortBy === "updated" ? desc(bookingEnquiries.updatedAt) : desc(bookingEnquiries.createdAt);
        const bookings = conditions.length > 0 ? await db.select().from(bookingEnquiries).where(and(...conditions)).orderBy(orderClause) : await db.select().from(bookingEnquiries).orderBy(orderClause);
        return res.status(200).json({ bookings: bookings.map(normalizeBookingRow) });
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/bookings", dbErr);
      }
    }
    const filtered = memoryBookings.map(normalizeBookingRow).filter((b) => {
      if (status && status !== "ALL" && b.status !== status) return false;
      if (eventDate && /^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
        const datesStr = String(b.eventDates || b.eventDate || "");
        if (b.eventDate !== eventDate && !datesStr.includes(eventDate)) return false;
      }
      if (eventType && eventType !== "ALL" && b.eventType !== eventType) return false;
      if (hallSelection && hallSelection !== "ALL" && b.hallSelection !== hallSelection) return false;
      if (search) {
        const q = search.toLowerCase();
        return String(b.customerName || "").toLowerCase().includes(q) || String(b.phoneNumber || "").toLowerCase().includes(q) || String(b.email || "").toLowerCase().includes(q) || String(b.referenceCode || "").toLowerCase().includes(q) || String(b.eventType || "").toLowerCase().includes(q) || String(b.hallSelection || "").toLowerCase().includes(q) || String(b.eventDate || "").toLowerCase().includes(q);
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "oldest") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (sortBy === "upcoming") {
        return String(a.eventDate).localeCompare(String(b.eventDate));
      }
      if (sortBy === "updated") {
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    return res.status(200).json({ bookings: filtered });
  } catch (error) {
    console.error("[/api/admin/bookings] Error fetching admin bookings:", error);
    return res.status(500).json({ error: "Failed to load booking enquiries" });
  }
});
app.patch("/api/admin/bookings/:id/status", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const status = sanitizeText(req.body?.status, 30).toUpperCase();
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid booking ID" });
    }
    if (!ALLOWED_BOOKING_STATUSES.includes(status)) {
      return res.status(400).json({ error: "Invalid status value" });
    }
    const now = /* @__PURE__ */ new Date();
    if (isDatabaseHealthy()) {
      try {
        await ensureDatabaseBookingSchema();
        const updated = await db.update(bookingEnquiries).set({ status, updatedAt: now }).where(eq(bookingEnquiries.id, id)).returning();
        if (updated.length > 0) {
          return res.status(200).json({ booking: normalizeBookingRow(updated[0]) });
        }
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/bookings/:id/status", dbErr);
      }
    }
    const idx = memoryBookings.findIndex((b) => Number(b.id) === id);
    if (idx !== -1) {
      memoryBookings[idx] = { ...memoryBookings[idx], status, updatedAt: now.toISOString() };
      return res.status(200).json({ booking: normalizeBookingRow(memoryBookings[idx]) });
    }
    return res.status(404).json({ error: "Booking enquiry not found" });
  } catch (error) {
    console.error("[/api/admin/bookings/:id/status] Error updating booking status:", error);
    return res.status(500).json({ error: "Failed to update booking status" });
  }
});
app.delete("/api/admin/bookings/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid booking ID" });
    }
    if (isDatabaseHealthy()) {
      try {
        await db.delete(bookingEnquiries).where(eq(bookingEnquiries.id, id));
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/bookings/:id", dbErr);
      }
    }
    memoryBookings = memoryBookings.filter((b) => Number(b.id) !== id);
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("[/api/admin/bookings/:id] Error deleting booking enquiry:", error);
    return res.status(500).json({ error: "Failed to delete booking enquiry" });
  }
});
app.get("/api/admin/contacts", requireAuth, async (req, res) => {
  try {
    const search = sanitizeText(req.query.search, 100);
    const status = sanitizeText(req.query.status, 30);
    if (isDatabaseHealthy()) {
      try {
        const conditions = [];
        if (status && status !== "ALL") {
          conditions.push(eq(contactEnquiries.status, status));
        }
        if (search) {
          const pattern = `%${search}%`;
          conditions.push(
            or(
              ilike(contactEnquiries.name, pattern),
              ilike(contactEnquiries.phoneNumber, pattern),
              ilike(contactEnquiries.message, pattern)
            )
          );
        }
        const contacts = conditions.length > 0 ? await db.select().from(contactEnquiries).where(and(...conditions)).orderBy(desc(contactEnquiries.submissionDate)) : await db.select().from(contactEnquiries).orderBy(desc(contactEnquiries.submissionDate));
        return res.status(200).json({ contacts });
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/contacts", dbErr);
      }
    }
    const filtered = memoryContacts.filter((c) => {
      if (status && status !== "ALL" && c.status !== status) return false;
      if (search) {
        const q = search.toLowerCase();
        return String(c.name || "").toLowerCase().includes(q) || String(c.phoneNumber || "").toLowerCase().includes(q) || String(c.message || "").toLowerCase().includes(q);
      }
      return true;
    });
    return res.status(200).json({ contacts: filtered });
  } catch (error) {
    console.error("[/api/admin/contacts] Error fetching contact enquiries:", error);
    return res.status(500).json({ error: "Failed to load contact enquiries" });
  }
});
app.patch("/api/admin/contacts/:id/status", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const status = sanitizeText(req.body?.status, 30);
    const allowedStatuses = ["UNREAD", "READ", "RESOLVED"];
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid contact ID" });
    }
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid status value" });
    }
    if (isDatabaseHealthy()) {
      try {
        const updated = await db.update(contactEnquiries).set({ status }).where(eq(contactEnquiries.id, id)).returning();
        if (updated.length > 0) {
          return res.status(200).json({ contact: updated[0] });
        }
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/contacts/:id/status", dbErr);
      }
    }
    const idx = memoryContacts.findIndex((c) => Number(c.id) === id);
    if (idx !== -1) {
      memoryContacts[idx] = { ...memoryContacts[idx], status };
      return res.status(200).json({ contact: memoryContacts[idx] });
    }
    return res.status(404).json({ error: "Contact enquiry not found" });
  } catch (error) {
    console.error("[/api/admin/contacts/:id/status] Error updating contact enquiry:", error);
    return res.status(500).json({ error: "Failed to update contact enquiry" });
  }
});
app.delete("/api/admin/contacts/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid contact ID" });
    }
    if (isDatabaseHealthy()) {
      try {
        await db.delete(contactEnquiries).where(eq(contactEnquiries.id, id));
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/contacts/:id", dbErr);
      }
    }
    memoryContacts = memoryContacts.filter((c) => Number(c.id) !== id);
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("[/api/admin/contacts/:id] Error deleting contact enquiry:", error);
    return res.status(500).json({ error: "Failed to delete contact enquiry" });
  }
});
app.post("/api/admin/gallery/upload", requireAuth, async (req, res) => {
  try {
    const dataUrl = typeof req.body?.imageData === "string" ? req.body.imageData : "";
    const match = dataUrl.match(/^data:image\/(jpeg|jpg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
    if (!match) {
      return res.status(400).json({
        error: "Invalid image format. Only JPEG, PNG, and WebP images are allowed."
      });
    }
    const ext = match[1] === "jpeg" ? "jpg" : match[1];
    const base64Data = match[2];
    const buffer = Buffer.from(base64Data, "base64");
    if (buffer.length > 8 * 1024 * 1024) {
      return res.status(400).json({ error: "Image file size must be under 8 MB." });
    }
    const imgbbKey = (process.env.IMGBB_API_KEY || process.env.VITE_IMGBB_API_KEY || "").trim();
    const configuredImgUrl = getConfiguredImageUrl();
    if (imgbbKey) {
      try {
        const uploadEndpoint = configuredImgUrl && configuredImgUrl.startsWith("https://api.imgbb.com") ? configuredImgUrl : "https://api.imgbb.com/1/upload";
        const formData = new URLSearchParams();
        formData.append("key", imgbbKey);
        formData.append("image", base64Data);
        const imgbbRes = await fetch(uploadEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: formData.toString()
        });
        if (imgbbRes.ok) {
          const imgbbJson = await imgbbRes.json();
          if (imgbbJson?.data?.url) {
            return res.status(200).json({
              imageUrl: imgbbJson.data.url,
              provider: "imgbb-cloud"
            });
          }
        }
      } catch (cloudErr) {
        console.warn("[/api/admin/gallery/upload] External cloud upload fallback triggered:", cloudErr);
      }
    }
    const safeFileName = `psc_${Date.now()}_${crypto3.randomBytes(6).toString("hex")}.${ext}`;
    const resolvedPath = path.resolve(UPLOADS_DIR, safeFileName);
    if (!resolvedPath.startsWith(UPLOADS_DIR + path.sep)) {
      return res.status(400).json({ error: "Invalid file destination" });
    }
    if (process.env.VERCEL || process.env.K_SERVICE) {
      return res.status(200).json({
        imageUrl: dataUrl,
        provider: "database-inline-url"
      });
    }
    try {
      fs2.writeFileSync(resolvedPath, buffer);
      const imageUrl = `/uploads/gallery/${safeFileName}`;
      return res.status(200).json({
        imageUrl,
        provider: "cloud-storage-url"
      });
    } catch {
      return res.status(200).json({
        imageUrl: dataUrl,
        provider: "database-inline-url"
      });
    }
  } catch (error) {
    console.error("[/api/admin/gallery/upload] Error uploading gallery image:", error);
    return res.status(500).json({ error: "Failed to process image upload" });
  }
});
app.post("/api/admin/gallery", requireAuth, async (req, res) => {
  try {
    const title = sanitizeText(req.body?.title, 140);
    const category = sanitizeText(req.body?.category, 60);
    const caption = sanitizeText(req.body?.caption || "", 300);
    const rawImageUrl = typeof req.body?.imageUrl === "string" && req.body.imageUrl.trim() ? req.body.imageUrl.trim() : getConfiguredImageUrl();
    if (!title) {
      return res.status(400).json({ error: "Image title is required." });
    }
    if (!category) {
      return res.status(400).json({ error: "Category is required." });
    }
    if (!isValidSafeImageUrl(rawImageUrl)) {
      return res.status(400).json({
        error: "Please provide a valid HTTP/HTTPS or hosted image URL."
      });
    }
    let itemRecord = {
      id: Date.now(),
      title,
      category,
      caption,
      imageUrl: rawImageUrl,
      uploadDate: (/* @__PURE__ */ new Date()).toISOString()
    };
    if (isDatabaseHealthy()) {
      try {
        const inserted = await db.insert(galleryImages).values({
          title,
          category,
          caption,
          imageUrl: rawImageUrl
        }).returning();
        if (inserted[0]) itemRecord = inserted[0];
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/gallery", dbErr);
        memoryGallery.unshift(itemRecord);
      }
    } else {
      memoryGallery.unshift(itemRecord);
    }
    return res.status(201).json({ item: itemRecord });
  } catch (error) {
    console.error("[/api/admin/gallery] Error creating gallery image:", error);
    return res.status(500).json({ error: "Failed to save gallery image" });
  }
});
app.put("/api/admin/gallery/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid gallery image ID" });
    }
    const title = sanitizeText(req.body?.title, 140);
    const category = sanitizeText(req.body?.category, 60);
    const caption = sanitizeText(req.body?.caption || "", 300);
    const imageUrl = typeof req.body?.imageUrl === "string" ? req.body.imageUrl.trim() : "";
    if (!title) {
      return res.status(400).json({ error: "Image title is required." });
    }
    if (!category) {
      return res.status(400).json({ error: "Category is required." });
    }
    if (!isValidSafeImageUrl(imageUrl)) {
      return res.status(400).json({
        error: "Please provide a valid HTTP/HTTPS or hosted image URL."
      });
    }
    if (isDatabaseHealthy()) {
      try {
        const updated = await db.update(galleryImages).set({
          title,
          category,
          caption,
          imageUrl
        }).where(eq(galleryImages.id, id)).returning();
        if (updated.length > 0) {
          return res.status(200).json({ item: updated[0] });
        }
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/gallery/:id", dbErr);
      }
    }
    const idx = memoryGallery.findIndex((g) => Number(g.id) === id);
    if (idx !== -1) {
      memoryGallery[idx] = {
        ...memoryGallery[idx],
        title,
        category,
        caption,
        imageUrl
      };
      return res.status(200).json({ item: memoryGallery[idx] });
    }
    return res.status(404).json({ error: "Gallery image not found" });
  } catch (error) {
    console.error("[/api/admin/gallery/:id] Error updating gallery image:", error);
    return res.status(500).json({ error: "Failed to update gallery image" });
  }
});
app.delete("/api/admin/gallery/:id", requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid gallery image ID" });
    }
    if (isDatabaseHealthy()) {
      try {
        await db.delete(galleryImages).where(eq(galleryImages.id, id));
      } catch (dbErr) {
        markDatabaseFailure("/api/admin/gallery/:id", dbErr);
      }
    }
    memoryGallery = memoryGallery.filter((g) => Number(g.id) !== id);
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("[/api/admin/gallery/:id] Error deleting gallery image:", error);
    return res.status(500).json({ error: "Failed to delete gallery image" });
  }
});
app.all("/api/*", (req, res) => {
  return res.status(404).json({
    error: `API endpoint not found: ${req.method} ${req.originalUrl}`
  });
});
app.use((err, req, res, _next) => {
  console.error("[express] Unhandled API server error:", err);
  if (req.originalUrl.startsWith("/api")) {
    return res.status(err?.status || 500).json({
      error: err?.message || "Internal server error"
    });
  }
  return res.status(500).json({ error: "Internal server error" });
});

// src/vercel-entry.ts
function handler(req, res) {
  try {
    if (req.url && !req.url.startsWith("/api")) {
      req.url = `/api${req.url.startsWith("/") ? "" : "/"}${req.url}`;
    }
    return app(req, res);
  } catch (error) {
    console.error("[vercel-handler] Unhandled invocation error:", error);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Internal server error"
      })
    );
  }
}
export {
  handler as default
};
