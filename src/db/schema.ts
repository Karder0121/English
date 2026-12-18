import { sqliteTable, text, integer, real, primaryKey, index } from "drizzle-orm/sqlite-core";

// ---- better-auth tables ----
export const user = sqliteTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("email_verified", { mode: "boolean" }).notNull().default(false),
  image: text("image"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
});

export const session = sqliteTable("session", {
  id: text("id").primaryKey(),
  expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
}, (t) => [index("session_user_idx").on(t.userId)]);

export const account = sqliteTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: integer("access_token_expires_at", { mode: "timestamp_ms" }),
  refreshTokenExpiresAt: integer("refresh_token_expires_at", { mode: "timestamp_ms" }),
  scope: text("scope"),
  password: text("password"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
}, (t) => [index("account_user_idx").on(t.userId)]);

export const verification = sqliteTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }),
}, (t) => [index("verification_identifier_idx").on(t.identifier)]);

// Login / sign-up rate limits, shared by all server instances (better-auth, storage: "database")
export const rateLimit = sqliteTable("rate_limit", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: integer("last_request").notNull(),
});

// ---- app tables ----
export const profile = sqliteTable("profile", {
  userId: text("user_id").primaryKey().references(() => user.id, { onDelete: "cascade" }),
  level: text("level"), // CEFR level from placement test, e.g. "B1"
  placementScore: integer("placement_score"),
  placementDetail: text("placement_detail"), // JSON
  placementAt: integer("placement_at", { mode: "timestamp_ms" }),
  dailyNew: integer("daily_new").notNull().default(10),
  xp: integer("xp").notNull().default(0),
  streak: integer("streak").notNull().default(0),
  lastStudyDay: text("last_study_day"), // YYYY-MM-DD (Asia/Ho_Chi_Minh)
});

// Spaced repetition state per user & word (SM-2)
export const wordProgress = sqliteTable(
  "word_progress",
  {
    userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    wordId: integer("word_id").notNull(),
    ease: real("ease").notNull().default(2.5),
    interval: integer("interval").notNull().default(0), // days
    reps: integer("reps").notNull().default(0),
    lapses: integer("lapses").notNull().default(0),
    due: integer("due", { mode: "timestamp_ms" }).notNull(),
    firstSeen: integer("first_seen", { mode: "timestamp_ms" }).notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.wordId] }), index("wp_due_idx").on(t.userId, t.due)],
);

// One row per user per day
export const dailyStat = sqliteTable(
  "daily_stat",
  {
    userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    day: text("day").notNull(),
    reviews: integer("reviews").notNull().default(0),
    newWords: integer("new_words").notNull().default(0),
    correct: integer("correct").notNull().default(0),
    xp: integer("xp").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.userId, t.day] })],
);

// Best score per user, conversation topic and activity
export const conversationProgress = sqliteTable(
  "conversation_progress",
  {
    userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    topicId: text("topic_id").notNull(),
    activity: text("activity").notNull(),
    best: integer("best").notNull().default(0), // 0..100
    attempts: integer("attempts").notNull().default(0),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.topicId, t.activity] })],
);

// Shared cache of Vietnamese machine translations for English definitions and examples
export const translationCache = sqliteTable(
  "translation_cache",
  {
    src: text("src").primaryKey(),
    vi: text("vi").notNull(),
    savedBy: text("saved_by"), // user who sent it, so bad entries can be traced and removed
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [index("tc_saved_by_idx").on(t.savedBy, t.createdAt)],
);

// Best score per listening/dictation lesson
export const listeningProgress = sqliteTable(
  "listening_progress",
  {
    userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    lessonId: text("lesson_id").notNull(),
    best: integer("best").notNull().default(0), // 0..100
    attempts: integer("attempts").notNull().default(0),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.lessonId] })],
);

// Speaking / writing attempts (also used to cap AI grading per day)
export const skillAttempt = sqliteTable(
  "skill_attempt",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    kind: text("kind").notNull(), // write | speak | read
    taskId: text("task_id").notNull(),
    score: integer("score").notNull(), // 0..100
    ai: integer("ai", { mode: "boolean" }).notNull().default(false),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [index("sa_user_idx").on(t.userId, t.createdAt), index("sa_ai_idx").on(t.ai, t.createdAt)],
);

// Spaced review of translation practice items ("s<id><dir>" for sentences, "w<id><dir>" for words; dir = ev | ve)
export const transProgress = sqliteTable(
  "trans_progress",
  {
    userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
    itemKey: text("item_key").notNull(),
    ease: real("ease").notNull().default(2.5),
    interval: integer("interval").notNull().default(0),
    reps: integer("reps").notNull().default(0),
    lapses: integer("lapses").notNull().default(0),
    due: integer("due", { mode: "timestamp_ms" }).notNull(),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.itemKey] }), index("tp_due_idx").on(t.userId, t.due)],
);
