import * as SQLite from "expo-sqlite";
import { AppSettings, Note } from "../types";
const DB_NAME = "notes_db.db";
export const initDB = async () => {
  const db = await SQLite.openDatabaseAsync(DB_NAME);

  await db.execAsync(
    `
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      content TEXT
    );
  `
  );
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY NOT NULL,
      darkMode INTEGER DEFAULT 0,
      fontSize INTEGER DEFAULT 16
    );
  `);
  const result = await db.getAllAsync("SELECT * FROM settings");
  if (result.length === 0) {
    await db.runAsync(
      "INSERT INTO settings (id, darkMode, fontSize) VALUES (?, ?, ?)",
      [1, 0, 16]
    );
  }
};

export const getNotes = async (): Promise<Note[]> => {
  const db = await SQLite.openDatabaseAsync(DB_NAME);
  return await db.getAllAsync<Note>("SELECT * FROM notes ORDER BY id DESC");
};

export const addNote = async (title: string, content: string) => {
  const db = await SQLite.openDatabaseAsync(DB_NAME);
  await db.runAsync("INSERT INTO notes (title, content) VALUES (?, ?)", [
    title,
    content,
  ]);
};

export const updateNote = async (
  id: number,
  title: string,
  content: string
) => {
  const db = await SQLite.openDatabaseAsync(DB_NAME);
  await db.runAsync("UPDATE notes SET title = ?, content = ? WHERE id = ?", [
    title,
    content,
    id,
  ]);
};

export const deleteNote = async (id: number) => {
  const db = await SQLite.openDatabaseAsync(DB_NAME);
  await db.runAsync("DELETE FROM notes WHERE id = ?", [id]);
};

export const getSettings = async (): Promise<AppSettings> => {
  const db = await SQLite.openDatabaseAsync(DB_NAME);
  const result = await db.getFirstAsync<{ darkMode: number; fontSize: number }>(
    "SELECT * FROM settings WHERE id = 1"
  );
  if (result) {
    return {
      darkMode: result.darkMode === 1,
      fontSize: result.fontSize,
    };
  }
  return { darkMode: false, fontSize: 16 };
};
export const saveSettings = async (darkMode: boolean, fontSize: number) => {
  const db = await SQLite.openDatabaseAsync(DB_NAME);
  await db.runAsync(
    "UPDATE settings SET darkMode = ?, fontSize = ? WHERE id = 1",
    [darkMode ? 1 : 0, fontSize]
  );
};
