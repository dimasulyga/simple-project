import { add, capitalize, config, formatNumber, groupBy, Logger, User } from './index';

const logger = new Logger(config.LOG_LEVEL);
logger.debug('Конфігурація: ' + JSON.stringify(config));

logger.info('add([2, 3, 4]) = ' + add([2, 3, 4]));
logger.info('add([]) = ' + add([]));
logger.info('capitalize("hello") = ' + capitalize('hello'));
logger.info('formatNumber(3.14159) = ' + formatNumber(3.14159));

const users: User[] = [
  { id: 1, name: 'Олена', role: 'admin', city: 'Одеса' },
  { id: 2, name: 'Андрій', role: 'user', city: 'Київ' },
  { id: 3, name: 'Ірина', role: 'user', city: 'Одеса' },
];
logger.debug('Групи за ролями: ' + JSON.stringify(groupBy(users, 'role')));

function printAll<T>(items: T[]) {
  items.forEach((item) => logger.info(String(item)));
}
printAll(['a', 'b']);
