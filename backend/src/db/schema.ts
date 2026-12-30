import { date, integer, pgTable, text, timestamp, unique } from "drizzle-orm/pg-core";

export const songs = pgTable("songs", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: text().notNull(),
  artist: text().notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow()
}, (t) => [
  unique().on(t.title, t.artist)
]);

export const monthlyTopSongs = pgTable("monthly_top_songs", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  songId: integer("song_id").notNull()
    .references(() => songs.id, {onDelete : "cascade"}),
  date: date().notNull(),
  playCount: integer("play_count").notNull()
}, (t) => [
  unique().on(t.songId, t.date)
]);