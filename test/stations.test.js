const stations = require('../src/stations');

test('finds a known station', () => {
  expect(stations.find('KSAN').name).toBe('San Diego Intl');
});

test('returns null for unknown station', () => {
  expect(stations.find('NOPE')).toBeNull();
});

test('groups by region', () => {
  const grouped = stations.byRegion();
  expect(Object.keys(grouped).sort()).toEqual(['east', 'west']);
});

test('summarize computes mean temperature', () => {
  const summary = stations.summarize([
    { observedAt: '2021-06-01T12:00:00Z', temperatureC: 20 },
    { observedAt: '2021-06-01T13:00:00Z', temperatureC: 22 },
  ]);
  expect(summary.count).toBe(2);
  expect(summary.meanTemperatureC).toBe(21);
});

test('summarize handles empty input', () => {
  expect(stations.summarize([])).toBeNull();
});
