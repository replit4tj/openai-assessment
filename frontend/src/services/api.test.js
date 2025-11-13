import { describe, test, expect, beforeEach, vi } from 'vitest';
import { createEntry, getEntries, deleteEntry, deleteAllEntries } from './api';

// Mock fetch globally
global.fetch = vi.fn();

describe('API Service', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  describe('createEntry', () => {
    test('should send POST request with prompt', async () => {
      const mockResponse = {
        id: '123',
        prompt: 'Test prompt',
        response: 'Test response',
        createdAt: Date.now()
      };

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse
      });

      const result = await createEntry('Test prompt');

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/entries'),
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({ prompt: 'Test prompt' })
        })
      );

      expect(result).toEqual(mockResponse);
    });

    test('should throw error on failed request', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        statusText: 'Bad Request',
        json: async () => ({ error: 'Validation error', message: 'Invalid prompt' })
      });

      await expect(createEntry('')).rejects.toThrow('Invalid prompt');
    });
  });

  describe('getEntries', () => {
    test('should send GET request and return entries', async () => {
      const mockEntries = [
        { id: '1', prompt: 'Test 1', response: 'Response 1' },
        { id: '2', prompt: 'Test 2', response: 'Response 2' }
      ];

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockEntries
      });

      const result = await getEntries();

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/entries'),
        expect.any(Object)
      );

      expect(result).toEqual(mockEntries);
    });
  });

  describe('deleteEntry', () => {
    test('should send DELETE request for specific entry', async () => {
      fetch.mockResolvedValueOnce({
        ok: true,
        status: 204
      });

      await deleteEntry('123');

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/entries/123'),
        expect.objectContaining({
          method: 'DELETE'
        })
      );
    });
  });

  describe('deleteAllEntries', () => {
    test('should send DELETE request to clear all entries', async () => {
      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ message: 'All entries deleted', count: 5 })
      });

      const result = await deleteAllEntries();

      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/entries'),
        expect.objectContaining({
          method: 'DELETE'
        })
      );

      expect(result.count).toBe(5);
    });
  });
});
