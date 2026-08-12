const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const config = require('./config');
const logger = require('./logger');
const stations = require('./stations');
const upstream = require('./upstream');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('tiny'));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', time: logger.stamp() });
});

app.get('/stations', (_req, res) => {
  res.json(stations.all());
});

app.get('/stations/:id', (req, res) => {
  const station = stations.find(req.params.id);
  if (!station) {
    return res.status(404).json({ error: 'unknown station' });
  }
  return res.json(station);
});

app.get('/stations/:id/latest', async (req, res) => {
  const station = stations.find(req.params.id);
  if (!station) {
    return res.status(404).json({ error: 'unknown station' });
  }
  try {
    const reading = await upstream.fetchReading(station.id);
    return res.json(reading);
  } catch (err) {
    logger.error(err.message);
    return res.status(502).json({ error: 'upstream unavailable' });
  }
});

if (require.main === module) {
  app.listen(config.port, () => {
    logger.info(`stationhub listening on port ${config.port}`);
  });
}

module.exports = app;
