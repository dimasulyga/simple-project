# simple-project

Лабораторна робота № 2 з дисципліни «Конструювання програмного забезпечення».
Виконав студент групи ІПЗ-3.01 Сулига Дмитро.

## Призначення

Невелика бібліотека утиліт на TypeScript: додавання чисел, перша велика літера в рядку,
форматування чисел, групування масиву об'єктів за полем і простий логер з рівнями.
Сама бібліотека тут другорядна. Мета роботи в тому, щоб на маленькому проєкті пройти
шлях від `npm init` до версії 2.0.0: налаштувати `package.json`, TypeScript, ESLint,
Prettier, Husky і Commitlint, читати налаштування з `.env` і перевіряти їх через Zod,
а кожну зміну публічного API оформлювати як реліз за правилами SemVer.

Кожна версія зроблена в два кроки. Спочатку в `src/demo.ts` навмисно пишеться
неправильний виклик, і перевірки (`lint`, `format:check`, `typecheck`) його ловлять.
Потім код виправляється, робиться коміт у форматі Conventional Commits і
`npm version minor` або `npm version major` створює коміт релізу та тег.

## Запуск

Потрібні Node.js 20+ і npm.

```bash
npm i
cp .env.example .env    # за бажанням змінити значення
npm run demo            # запуск src/demo.ts через tsx
npm run build           # збірка в dist/ (CJS, ESM і типи)
```

Інші скрипти:

| Скрипт                                    | Що робить                                  |
| ----------------------------------------- | ------------------------------------------ |
| `npm run lint` / `npm run lint:fix`       | ESLint для `.ts` файлів                    |
| `npm run format` / `npm run format:check` | Prettier, запис або тільки перевірка       |
| `npm run typecheck`                       | `tsc --noEmit`                             |
| `npm run demo`                            | приклад використання бібліотеки            |
| `npm run build`                           | `tsup src/index.ts --format cjs,esm --dts` |

## Змінні середовища (.env)

Файл `.env` не потрапляє в репозиторій (він є в `.gitignore`). Зразок з поясненнями лежить у
`.env.example`. Для знімків використано такий `.env`:

```
APP_PRECISION=3
LOG_LEVEL=debug
```

`src/config.ts` завантажує `.env` через `dotenv` і перевіряє значення схемою Zod:

- `APP_PRECISION` ціле число від 0 до 10, за замовчуванням 2 (кількість знаків у `formatNumber`);
- `LOG_LEVEL` одне з `silent`, `info`, `debug`, за замовчуванням `info`.

Якщо значення неправильне, програма падає одразу при старті з `ZodError`
(рис. 18, запуск з `APP_PRECISION=20`).

## Приклади використання

```ts
import { add, capitalize, formatNumber, groupBy, Logger, config, User } from 'simple-project';

add([2, 3, 4]); // 9
capitalize('hello'); // 'Hello'

formatNumber(3.14159); // '3.142' при APP_PRECISION=3
formatNumber(1250.5, { precision: 1, suffix: ' грн' }); // '1250.5 грн'
formatNumber(42, { prefix: '$', precision: 0 }); // '$42'

const users: User[] = [
  { id: 1, name: 'Олена', role: 'admin', city: 'Одеса' },
  { id: 2, name: 'Андрій', role: 'user', city: 'Київ' },
];
groupBy(users, 'role'); // { admin: [...], user: [...] }
groupBy(users, 'age'); // помилка компіляції: 'age' не є ключем User

const logger = new Logger(config.LOG_LEVEL);
logger.info('звичайне повідомлення');
logger.debug('видно лише при LOG_LEVEL=debug');
```

## Історія версій

| Версія | Тег                         | Що змінилось                                                                                  |
| ------ | --------------------------- | --------------------------------------------------------------------------------------------- |
| 0.0.0  |                             | Каркас: `npm init`, `tsconfig.json`, ESLint, Prettier, Husky, Commitlint, скрипти             |
| 0.1.0  | [v0.1.0](../../tree/v0.1.0) | `add` і `capitalize` з типом `any`                                                            |
| 0.2.0  | [v0.2.0](../../tree/v0.2.0) | Типи `number` і `string` для `add` і `capitalize`                                             |
| 0.3.0  | [v0.3.0](../../tree/v0.3.0) | Тип `NumberFormatOptions` і функція `formatNumber`                                            |
| 0.4.0  | [v0.4.0](../../tree/v0.4.0) | Інтерфейс `User` і узагальнена функція `groupBy`                                              |
| 0.5.0  | [v0.5.0](../../tree/v0.5.0) | `config.ts` (dotenv + Zod), клас `Logger`, `formatNumber` бере `APP_PRECISION` з конфігурації |
| 1.0.0  | [v1.0.0](../../tree/v1.0.0) | `any` заборонено, `main`/`module`/`types`/`exports` у `package.json`, збірка в `dist/`        |
| 2.0.0  | [v2.0.0](../../tree/v2.0.0) | Несумісна зміна: `add(values: number[])` замість `add(a, b)`                                  |

Список усіх релізів: [Releases](../../releases), теги: [Tags](../../tags).

### 0.0.0 Каркас проєкту

Після `npm init` встановлено залежності (`dotenv`, `zod`) і dev-залежності
(`typescript`, `tsup`, `eslint`, `prettier`, `husky`, `commitlint` та інші), створено
`eslint.config.cjs`, `.prettierrc.cjs`, `commitlint.config.cjs` і хуки Husky.
Перша перевірка показала, що Prettier не влаштовує форматування `tsconfig.json` і
`src/index.ts`. Після `npm run format` усі перевірки пройшли, і коміт каркасу
пройшов через обидва хуки.

![Перші перевірки](docs/screenshots/01_scaffold_checks.png)
![Коміт каркасу](docs/screenshots/03_scaffold_commit.png)

### 0.1.0 Прості функції з any

У `demo.ts` спеціально залишено рядок у подвійних лапках і невикористану змінну.
ESLint видав помилку `no-unused-vars`, а Prettier позначив файл. Також видно попередження
`no-explicit-any` для функцій бібліотеки і проблему самого `any`: `add('2', 3)` повертає `23`.

![Помилки 0.1.0](docs/screenshots/04_v010_errors.png)
![Виправлено](docs/screenshots/05_v010_fixed.png)
![Реліз 0.1.0](docs/screenshots/07_v010_release.png)

### 0.2.0 Базові типи

Після додавання типів виклики `add('2', 3)` і `capitalize(123)` не компілюються.
Спроба закомітити такий код зупинилась на хуку pre-commit. Коміт з повідомленням
`added types` не пропустив Commitlint (немає типу коміту).

![Помилки типів і хук pre-commit](docs/screenshots/08_v020_errors.png)
![Commitlint відхилив повідомлення](docs/screenshots/09_v020_commitlint.png)
![Реліз 0.2.0](docs/screenshots/10_v020_commit.png)

### 0.3.0 formatNumber

`formatNumber('abc')` і опечатка `precison` в об'єкті опцій ловляться компілятором.
Точність за замовчуванням береться з `process.env.APP_PRECISION`.

![Помилки 0.3.0](docs/screenshots/11_v030_errors.png)
![Робота formatNumber](docs/screenshots/12_v030_fixed.png)

### 0.4.0 User і groupBy

`groupBy<T, K extends keyof T>` приймає тільки існуючі ключі, тому `groupBy(users, 'age')`
дає помилку `TS2345`.

![Помилка groupBy](docs/screenshots/14_v040_errors.png)
![Групування](docs/screenshots/15_v040_fixed.png)

### 0.5.0 Конфігурація і Logger

Тип `LogLevel` обмежує рівні трьома значеннями, тому `new Logger('verbose')` не
компілюється. Після виправлення логер створюється з `config.LOG_LEVEL`. На знімку
видно три запуски: з `.env` (debug), з `LOG_LEVEL=info` і з неправильним `APP_PRECISION=20`.

![Помилка Logger](docs/screenshots/17_v050_errors.png)
![Запуски з різними змінними](docs/screenshots/18_v050_fixed.png)

### 1.0.0 Стабільний API

Правило `@typescript-eslint/no-explicit-any` переведено з `warn` в `error`, тому
функція з `any[]` у демо вже не проходить лінтер. У `package.json` додано `main`,
`module`, `types` і `exports`, після збірки бібліотека підключається і через `require`, і через `import`.

![any тепер помилка](docs/screenshots/20_v100_any_error.png)
![Збірка і перевірка dist](docs/screenshots/21_v100_build.png)

### 2.0.0 Несумісна зміна

`add` тепер приймає масив чисел. Старий виклик `add(2, 3)` перестав компілюватись, тому
це мажорна версія. Коміт має `!` після типу і футер `BREAKING CHANGE`.

![Старий виклик add](docs/screenshots/23_v200_errors.png)
![Реліз 2.0.0](docs/screenshots/25_v200_release.png)

## Husky і Commitlint

- `.husky/pre-commit` запускає `npm run lint && npm run format:check && npm run typecheck`;
- `.husky/commit-msg` запускає `npx --no-install commitlint --edit $1`.

Хуки спрацьовують і під час `npm version`, бо ця команда теж робить коміт.
Приклади: рис. 8 (pre-commit зупинив коміт через помилки типів) і рис. 9
(commit-msg не пропустив повідомлення без типу).

## Проблеми, які трапились

1. `tsc --init` у TypeScript 6 створює конфігурацію з `module: nodenext`,
   `verbatimModuleSyntax` і `types: []`. З нею не бачився `process`, і не працював
   `import * as dotenv`. Конфігурацію спрощено до `module: ESNext`,
   `moduleResolution: Bundler`, `types: ["node"]`, `strict: true`.
2. `npm version` за замовчуванням робить коміт з повідомленням `0.1.0`, і Commitlint його
   відхиляє. У `.npmrc` задано `message="chore(release): %s"`.
3. Після першої збірки ESLint почав перевіряти файли в `dist/` і видав 15 помилок.
   Тека `dist/**` додана в `ignores` конфігурації ESLint.
4. tsup без налаштувань називає CommonJS-файл `dist/index.js`, а в `package.json` потрібен
   `dist/index.cjs`. Додано `tsup.config.ts` з `outExtension`.
5. Базове правило `no-unused-vars` вважало невикористаним параметр конструктора
   `private level` у `Logger`. Поле оголошено окремо і присвоюється в конструкторі.

## Структура

```
src/
  config.ts   читання .env і перевірка через Zod
  index.ts    функції, типи і Logger
  demo.ts     приклад використання
docs/screenshots/   знімки терміналу для звіту
```
