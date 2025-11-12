import db from '../db/database.js';
import { v4 as uuidv4 } from 'uuid';

/**
 * Create a new entry
 * @param {object} data - Entry data
 * @returns {object} Created entry
 */
export function createEntry({ prompt, response, model, tokens, rawMeta }) {
  const id = uuidv4();
  const createdAt = Date.now();

  const stmt = db.prepare(`
    INSERT INTO entries (id, prompt, response, model, tokens, created_at, raw_meta)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    id,
    prompt,
    response,
    model,
    tokens,
    createdAt,
    JSON.stringify(rawMeta)
  );

  return {
    id,
    prompt,
    response,
    model,
    tokens,
    createdAt,
    rawMeta
  };
}

/**
 * Get all entries, newest first
 * @returns {Array} List of entries
 */
export function getAllEntries() {
  const stmt = db.prepare(`
    SELECT id, prompt, response, model, tokens, created_at as createdAt, raw_meta as rawMeta
    FROM entries
    ORDER BY created_at DESC
  `);

  const rows = stmt.all();

  return rows.map(row => ({
    ...row,
    rawMeta: row.rawMeta ? JSON.parse(row.rawMeta) : null
  }));
}

/**
 * Get a single entry by ID
 * @param {string} id - Entry ID
 * @returns {object|null} Entry or null if not found
 */
export function getEntryById(id) {
  const stmt = db.prepare(`
    SELECT id, prompt, response, model, tokens, created_at as createdAt, raw_meta as rawMeta
    FROM entries
    WHERE id = ?
  `);

  const row = stmt.get(id);

  if (!row) return null;

  return {
    ...row,
    rawMeta: row.rawMeta ? JSON.parse(row.rawMeta) : null
  };
}

/**
 * Delete an entry by ID
 * @param {string} id - Entry ID
 * @returns {boolean} True if deleted, false if not found
 */
export function deleteEntry(id) {
  const stmt = db.prepare('DELETE FROM entries WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0;
}

/**
 * Delete all entries
 * @returns {number} Number of deleted entries
 */
export function deleteAllEntries() {
  const stmt = db.prepare('DELETE FROM entries');
  const result = stmt.run();
  return result.changes;
}
