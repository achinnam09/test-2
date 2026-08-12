const request = require('supertest');

jest.mock('../src/upstream', () => ({
  fetchReading: jest.fn(),
  fetchStationList: jest.fn(),
  client: {},
}));

const upstream = require('../src/upstream');
const app = require('../src/index');

describe('stationhub api', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  test('lists stations', async () => {
    const res = await request(app).get('/stations');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('unknown station is 404', async () => {
    const res = await request(app).get('/stations/NOPE');
    expect(res.statusCode).toBe(404);
  });

  test('latest proxies upstream', async () => {
    upstream.fetchReading.mockResolvedValue({ temperatureC: 21.5 });
    const res = await request(app).get('/stations/KSAN/latest');
    expect(res.statusCode).toBe(200);
    expect(res.body.temperatureC).toBe(21.5);
  });

  test('upstream failure is 502', async () => {
    upstream.fetchReading.mockRejectedValue(new Error('boom'));
    const res = await request(app).get('/stations/KSAN/latest');
    expect(res.statusCode).toBe(502);
  });
});
