import { add, capitalize, formatNumber } from './index';

console.log('add(2, 3) =', add(2, 3));
console.log('capitalize("hello") =', capitalize('hello'));

console.log(formatNumber(3.14159));
console.log(formatNumber(3.14159, { precision: 3 }));
console.log(formatNumber(1250.5, { precision: 1, suffix: ' грн' }));
console.log(formatNumber(42, { prefix: '$', precision: 0 }));
