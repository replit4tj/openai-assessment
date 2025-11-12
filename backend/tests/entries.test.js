import { describe, test, expect, beforeEach, jest } from '@jest/globals';
import request from 'supertest';
import app from '../src/index.js';
import * as entriesService from '../src/services/entries.js';
import * as openaiService from '../src/services/openai.js';

// Mock the OpenAI service
jest.unstable_mockModule('../src/services/openai.js', () => ({
  getCompletion: jest.fn()
}));

describe('Entries API', () => {
  beforeEach(() => {
    // Clear all entries before each test
    entriesService.deleteAllEntries();

    // Reset mocks
    jest.clearAllMocks();
  });

  describe('POST /api/entries', () => {
    test('should create a new entry with valid prompt', async () => {
      // Mock OpenAI response
      openaiService.getCompletion.mockResolvedValue({
        response: 'Test response',
        model: 'gpt-4o-mini',
        tokens: 50,
        rawMeta: { id: 'test-id' }
      });

      const response = await request(app)
        .post('/api/entries')
        .send({ prompt: 'Test prompt' })
        .expect(201);

      expect(response.body).toMatchObject({
        prompt: 'Test prompt',
        response: 'Test response',
        model: 'gpt-4o-mini',
        tokens: 50
      });
      expect(response.body.id).toBeDefined();
      expect(response.body.createdAt).toBeDefined();
    });

    test('should return 400 for empty prompt', async () => {
      const response = await request(app)
        .post('/api/entries')
        .send({ prompt: '' })
        .expect(400);

      expect(response.body.error).toBe('Validation error');
    });

    test('should return 400 for missing prompt', async () => {
      const response = await request(app)
        .post('/api/entries')
        .send({})
        .expect(400);

      expect(response.body.error).toBe('Validation error');
    });

    test('should return 400 for non-string prompt', async () => {
      const response = await request(app)
        .post('/api/entries')
        .send({ prompt: 123 })
        .expect(400);

      expect(response.body.error).toBe('Validation error');
    });

    test('should return 400 for prompt that is too long', async () => {
      const longPrompt = 'a'.repeat(10001);
      const response = await request(app)
        .post('/api/entries')
        .send({ prompt: longPrompt })
        .expect(400);

      expect(response.body.message).toContain('too long');
    });
  });

  describe('GET /api/entries', () => {
    test('should return empty array when no entries exist', async () => {
      const response = await request(app)
        .get('/api/entries')
        .expect(200);

      expect(response.body).toEqual([]);
    });

    test('should return all entries', async () => {
      // Create test entries
      entriesService.createEntry({
        prompt: 'Test 1',
        response: 'Response 1',
        model: 'gpt-4o-mini',
        tokens: 10,
        rawMeta: {}
      });

      entriesService.createEntry({
        prompt: 'Test 2',
        response: 'Response 2',
        model: 'gpt-4o-mini',
        tokens: 20,
        rawMeta: {}
      });

      const response = await request(app)
        .get('/api/entries')
        .expect(200);

      expect(response.body).toHaveLength(2);
      expect(response.body[0].prompt).toBe('Test 2'); // Newest first
      expect(response.body[1].prompt).toBe('Test 1');
    });
  });

  describe('DELETE /api/entries/:id', () => {
    test('should delete an existing entry', async () => {
      const entry = entriesService.createEntry({
        prompt: 'Test',
        response: 'Response',
        model: 'gpt-4o-mini',
        tokens: 10,
        rawMeta: {}
      });

      await request(app)
        .delete(`/api/entries/${entry.id}`)
        .expect(204);

      // Verify it's deleted
      const entries = entriesService.getAllEntries();
      expect(entries).toHaveLength(0);
    });

    test('should return 404 for non-existent entry', async () => {
      const response = await request(app)
        .delete('/api/entries/non-existent-id')
        .expect(404);

      expect(response.body.error).toBe('Not found');
    });
  });

  describe('DELETE /api/entries', () => {
    test('should delete all entries', async () => {
      // Create test entries
      entriesService.createEntry({
        prompt: 'Test 1',
        response: 'Response 1',
        model: 'gpt-4o-mini',
        tokens: 10,
        rawMeta: {}
      });

      entriesService.createEntry({
        prompt: 'Test 2',
        response: 'Response 2',
        model: 'gpt-4o-mini',
        tokens: 20,
        rawMeta: {}
      });

      const response = await request(app)
        .delete('/api/entries')
        .expect(200);

      expect(response.body.count).toBe(2);

      // Verify they're deleted
      const entries = entriesService.getAllEntries();
      expect(entries).toHaveLength(0);
    });
  });
});
