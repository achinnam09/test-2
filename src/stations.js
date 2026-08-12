const _ = require('lodash');
const moment = require('moment');

const SEED = [
  { id: 'KSAN', name: 'San Diego Intl', region: 'west' },
  { id: 'KLAX', name: 'Los Angeles Intl', region: 'west' },
  { id: 'KJFK', name: 'John F. Kennedy Intl', region: 'east' },
];

function all() {
  return _.cloneDeep(SEED);
}

function byRegion() {
  return _.groupBy(all(), 'region');
}

function find(id) {
  return _.find(all(), (station) => station.id === id) || null;
}

function summarize(readings) {
  if (_.isEmpty(readings)) {
    return null;
  }
  const sorted = _.sortBy(readings, (r) => moment(r.observedAt).valueOf());
  return {
    count: sorted.length,
    latestAt: moment(_.last(sorted).observedAt).format(),
    meanTemperatureC: _.round(_.meanBy(sorted, 'temperatureC'), 2),
  };
}

module.exports = { all, byRegion, find, summarize };
