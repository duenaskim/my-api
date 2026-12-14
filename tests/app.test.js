const request = require('supertest');
const app = require('../src/app');

test('GET /health returns ok', async () => {
  const res = await request(app).get('/health');
  expect(res.status).toBe(200);
  expect(res.body.status).toBe('ok');
});

test('GET /api/greeting/:name returns a greeting', async () => {
  const res = await request(app).get('/api/greeting/Ana');
  expect(res.status).toBe(200);
  expect(res.body.message).toBe('Hello, Ana!');
});