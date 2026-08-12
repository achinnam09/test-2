const axios = require('axios');
const fetch = require('node-fetch');
const { v4: uuidv4 } = require('uuid');

const config = require('./config');
const logger = require('./logger');

const client = axios.create({
  baseURL: config.upstreamUrl,
  timeout: config.requestTimeoutMs,
  headers: { 'User-Agent': 'stationhub/0.1.0' },
});

async function fetchReading(stationId) {
  const correlationId = uuidv4();
  try {
    const response = await client.get(`/stations/${stationId}/latest`, {
      headers: { 'X-Correlation-Id': correlationId },
    });
    return response.data;
  } catch (err) {
    // axios 0.x error shape
    if (err.response) {
      logger.warn(`upstream returned ${err.response.status} for ${stationId}`);
    }
    throw err;
  }
}

async function fetchStationList() {
  const response = await fetch(`${config.upstreamUrl}/stations`, {
    timeout: config.requestTimeoutMs,
  });
  if (!response.ok) {
    throw new Error(`upstream list failed: ${response.status}`);
  }
  return response.json();
}

module.exports = { fetchReading, fetchStationList, client };
