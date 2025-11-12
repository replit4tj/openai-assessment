import { describe, test, expect } from '@jest/globals';
import request from 'supertest';
import app from '../src/index.js';

describe('Health API', () => {
  describe('GET /api/health', () => {
    test('should return health status', async () => {
      const response = await request(app)
        .get('/api/health')
        .expect(200);

      expect(response.body).toMatchObject({
        status: 'ok',
        database: 'healthy'
      });
      expect(response.body.uptime).toBeDefined();
      expect(response.body.timestamp).toBeDefined();
    });
  });
});
