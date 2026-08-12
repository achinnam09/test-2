#!/usr/bin/env node
const { program } = require('commander');
const chalk = require('chalk');
const moment = require('moment');

const stations = require('./stations');

program.name('stationhub').version('0.1.0');

program
  .command('list')
  .description('list known stations')
  .option('-r, --region <region>', 'filter by region')
  .action((options) => {
    const grouped = stations.byRegion();
    const regions = options.region ? [options.region] : Object.keys(grouped);
    regions.forEach((region) => {
      console.log(chalk.bold(region));
      (grouped[region] || []).forEach((station) => {
        console.log(`  ${station.id}\t${station.name}`);
      });
    });
  });

program
  .command('since <timestamp>')
  .description('print how long ago a timestamp was')
  .action((timestamp) => {
    const parsed = moment(timestamp);
    if (!parsed.isValid()) {
      console.error(chalk.red('invalid timestamp'));
      process.exit(1);
    }
    console.log(parsed.fromNow());
  });

program.parse(process.argv);
