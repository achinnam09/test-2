const chalk = require('chalk');
const moment = require('moment');

function stamp() {
  return moment().format('YYYY-MM-DD HH:mm:ss');
}

function info(message) {
  console.log(`${chalk.gray(stamp())} ${chalk.blue('INFO')}  ${message}`);
}

function warn(message) {
  console.log(`${chalk.gray(stamp())} ${chalk.yellow('WARN')}  ${message}`);
}

function error(message) {
  console.error(`${chalk.gray(stamp())} ${chalk.red('ERROR')} ${message}`);
}

module.exports = { info, warn, error, stamp };
