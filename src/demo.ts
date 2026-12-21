import { add, capitalize, formatNumber, groupBy, User } from './index';

console.log('add(2, 3) =', add(2, 3));
console.log('capitalize("hello") =', capitalize('hello'));
console.log(formatNumber(3.14159));

const users: User[] = [
  { id: 1, name: 'Олена', role: 'admin', city: 'Одеса' },
  { id: 2, name: 'Андрій', role: 'user', city: 'Київ' },
  { id: 3, name: 'Ірина', role: 'user', city: 'Одеса' },
  { id: 4, name: 'Максим', role: 'user', city: 'Львів' },
];

console.log('За ролями:', groupBy(users, 'role'));
console.log('За містом:', groupBy(users, 'city'));
