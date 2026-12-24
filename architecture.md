# Архитектура приложения «Сапёр»

## 1. Структура проекта

Репозиторий содержит два независимых пакета.

### 1.1. `ui-library` — библиотека общих компонентов

Назначение: переиспользуемые UI-компоненты для игры «Сапёр».

Структура:
ui-library/
├── src/
│ ├── Button/
│ ├── GameBoard/
│ ├── StatusPanel/
│ ├── Modal/
│ ├── index.ts
│ └── setupTests.ts
├── package.json
├── tsconfig.json
├── eslint.config.js
├── jest.config.ts
└── vite.config.ts

### 1.2. `web-app` — основное приложение

Структура:
web-app/
├── src/
│ ├── pages/
│ │ ├── HomePage.tsx
│ │ ├── GamePage.tsx
│ │ ├── RecordsPage.tsx
│ │ └── RecordDetailPage.tsx
│ ├── components/
│ │ ├── Layout.tsx
│ │ └── NavBar.tsx
│ ├── App.tsx
│ ├── main.tsx
│ └── setupTests.ts
├── index.html
├── package.json
├── tsconfig.json
├── eslint.config.js
├── jest.config.ts
└── vite.config.ts

## 2. Используемые библиотеки

| Библиотека | Версия | Назначение |
|---|---|---|
| react | ^19.3.0 | UI-библиотека |
| react-dom | ^19.3.0 | Рендер React в DOM |
| react-router-dom | ^7.0.0 | Роутинг |
| typescript | ^5.4.0 | Типизация |
| vite | ^7.0.0 | Сборка и dev-сервер |
| @vitejs/plugin-react | ^5.0.0 | Vite-плагин для React |
| jest | ^30.0.0 | Тесты |
| ts-jest | ^29.1.0 | Jest + TypeScript |
| @testing-library/react | ^16.0.0 | Тесты React-компонентов |
| @testing-library/jest-dom | ^6.4.0 | Матчеры DOM |
| eslint | ^9.0.0 | Линтер |
| typescript-eslint | ^8.0.0 | ESLint для TS |
| eslint-plugin-react | ^7.34.0 | ESLint для React |
| eslint-plugin-react-hooks | ^5.1.0 | ESLint для React Hooks |
| eslint-plugin-react-refresh | ^0.4.16 | ESLint для React Refresh |
| eslint-plugin-import | ^2.31.0 | ESLint для импортов |
| globals | ^16.0.0 | Глобальные переменные ESLint |
| identity-obj-proxy | ^3.0.0 | Мок CSS-импортов в Jest |
| @eslint/js | ^9.0.0 | Базовые правила ESLint |
| jest-environment-jsdom | ^30.0.0 | jsdom-окружение для Jest |
| @types/react | ^19.3.0 | Типы React |
| @types/react-dom | ^19.3.0 | Типы React DOM |

## 3. Компоненты

### 3.1. `ui-library`
- **Button** — кнопка с вариантами, размерами, `disabled`.
- **GameBoard** — сетка клеток «Сапёра».
- **StatusPanel** — таймер, счётчик мин, статус, кнопка «Новая игра».
- **Modal** — модальное окно.

### 3.2. `web-app`
- **Layout**, **NavBar** — каркас и навигация.
- **HomePage** — выбор сложности.
- **GamePage** — игровой экран.
- **RecordsPage** — рекорды.
- **RecordDetailPage** — детали рекорда по id.

## 4. Роутинг

| Маршрут | Страница |
|---|---|
| `/` | HomePage |
| `/game/:difficulty` | GamePage |
| `/records` | RecordsPage |
| `/records/:id` | RecordDetailPage |

