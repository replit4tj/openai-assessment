import express from 'express';
import { getCompletion } from '../services/openai.js';
import * as entriesService from '../services/entries.js';

const router = express.Router();

/**
 * POST /api/entries
 * Create a new chat entry
 */
router.post('/', async (req, res, next) => {
  try {
    const { prompt } = req.body;

    // Validate prompt
    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      const error = new Error('Prompt is required and must be a non-empty string');
      error.status = 400;
      throw error;
    }

    if (prompt.length > 10000) {
      const error = new Error('Prompt is too long (max 10000 characters)');
      error.status = 400;
      throw error;
    }

    console.log(JSON.stringify({
      type: 'llm_request',
      requestId: req.requestId,
      promptLength: prompt.length,
      timestamp: new Date().toISOString()
    }));

    // Get completion from OpenAI
    const { response, model, tokens, rawMeta } = await getCompletion(prompt);

    console.log(JSON.stringify({
      type: 'llm_response',
      requestId: req.requestId,
      model,
      tokens,
      responseLength: response.length,
      timestamp: new Date().toISOString()
    }));

    // Save to database
    const entry = entriesService.createEntry({
      prompt,
      response,
      model,
      tokens,
      rawMeta
    });

    res.status(201).json({
      id: entry.id,
      prompt: entry.prompt,
      response: entry.response,
      model: entry.model,
      tokens: entry.tokens,
      createdAt: entry.createdAt
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/entries
 * Get all chat entries
 */
router.get('/', async (req, res, next) => {
  try {
    const entries = entriesService.getAllEntries();

    // Return without rawMeta to keep response clean
    const cleanEntries = entries.map(({ rawMeta, ...entry }) => entry);

    res.json(cleanEntries);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/entries/:id
 * Get a single entry by ID
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const entry = entriesService.getEntryById(id);

    if (!entry) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Entry not found'
      });
    }

    res.json(entry);
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/entries/:id
 * Delete a single entry
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = entriesService.deleteEntry(id);

    if (!deleted) {
      return res.status(404).json({
        error: 'Not found',
        message: 'Entry not found'
      });
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/entries
 * Delete all entries (clear history)
 */
router.delete('/', async (req, res, next) => {
  try {
    const count = entriesService.deleteAllEntries();

    res.json({
      message: 'All entries deleted',
      count
    });
  } catch (error) {
    next(error);
  }
});

export default router;
