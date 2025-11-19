const request = require('supertest');
const app = require('../app');
describe('Products API', () => {
  let createdId;
  test('POST /api/products', async () => {
    const res = await request(app)
      .post('/api/products')
      .send({ name: 'Test Product', description: 'x', price: 9.99 })
      .expect(201);
    expect(res.body.id).toBeDefined();
    createdId = res.body.id;
  });
  test('GET /api/products', async () => {
    const res = await request(app).get('/api/products').expect(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
  test('GET /api/products/:id', async () => {
    const res = await request(app).get(`/api/products/${createdId}`).expect(200);
    expect(res.body.id).toBe(createdId);
  });
  test('PUT /api/products/:id', async () => {
    const res = await request(app).put(`/api/products/${createdId}`).send({ price: 19.99 }).expect(200);
    expect(res.body.price).toBe(19.99);
  });
  test('DELETE /api/products/:id', async () => {
    await request(app).delete(`/api/products/${createdId}`).expect(204);
  });
});
