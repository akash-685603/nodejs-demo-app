const request = require('supertest');
const app = require('../index');

describe('GET /', () => {
  it('responds with json and 200 status', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: 'Hello from nodejs-demo-app' });
  });
});
