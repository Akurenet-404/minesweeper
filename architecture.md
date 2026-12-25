# Архитектура приложения «Сапёр»

## 1. Структура проекта

Репозиторий содержит два независимых пакета.

### 1.1. `ui-library` — библиотека общих компонентов

Назначение: переиспользуемые UI-компоненты для игры «Сапёр» и других экранов.

Структура:
ui-library/
├── src/
│ ├── Button/ # кнопка
│ ├── GameBoard/ # игровое поле
│ ├── StatusPanel/ # панель статуса
│ ├── Modal/ # модальное окно
│ ├── index.ts # публичный экспорт
│ └── setupTests.ts
├── package.json
├── tsconfig.json
├── eslint.config.js
├── jest.config.ts
└── vite.config.ts

### 1.2. `web-app` — основное приложение

Назначение: маршрутизация, страницы, интеграция компонентов библиотеки.

Структура:
web-app/
├── src/
│ ├── pages/
│ │ ├── HomePage.tsx
│ │ ├── GamePage.tsx
│ │ ├── RecordsPage.tsx
│ │ ├── RecordDetailPage.tsx
│ │ 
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
| typescript | ~5.9.3 | Типизация |
| vite | ^7.1.11 | Сборка и dev-сервер |
| @vitejs/plugin-react | ^5.0.4 | Vite-плагин для React |
| jest | ^30.2.0 | Тесты |
| ts-jest | ^29.4.5 | Jest + TypeScript |
| @testing-library/react | ^16.3.0 | Тесты React-компонентов |
| @testing-library/jest-dom | ~6.9.1 | Матчеры DOM |
| @testing-library/user-event | ^14.6.1 | Симуляция действий пользователя |
| eslint | ^9.36.0 | Линтер |
| @eslint/js | ^9.36.0 | Базовые правила ESLint |
| typescript-eslint | ^8.45.0 | ESLint для TS |
| eslint-plugin-react | ^7.37.5 | ESLint для React |
| eslint-plugin-react-hooks | ^7.1.1 | ESLint для React Hooks |
| eslint-plugin-react-refresh | ^0.5.7 | ESLint для React Refresh |
| eslint-plugin-import | ^2.32.0 | ESLint для импортов |
| globals | ^17.13.0 | Глобальные переменные ESLint |
| identity-obj-proxy | ^3.0.0 | Мок CSS-импортов в Jest |
| jest-environment-jsdom | ^30.2.0 | jsdom-окружение для Jest |
| @types/jest | ^30.0.0 | Типы Jest |
| @types/node | ^26.6.4 | Типы Node |
| @types/react | ^19.3.0 | Типы React |
| @types/react-dom | ^19.3.0 | Типы React DOM |

## 3. Разрабатываемые компоненты

### 3.1. `ui-library`
- **Button** — кнопка с вариантами (`primary`, `ghost`, `danger`), размерами (`sm`, `md`, `lg`), `disabled`.
- **GameBoard** — сетка клеток «Сапёра» (закрыта, открыта, флаг, мина, число).
- **StatusPanel** — таймер, счётчик мин, статус, кнопка «Новая игра».
- **Modal** — модальное окно для рекордов/подтверждений.

### 3.2. `web-app`
- **Layout** — общий каркас с навигацией.
- **NavBar** — ссылки на страницы.
- **HomePage** — выбор сложности.
- **GamePage** — игровой экран (использует `GameBoard`, `StatusPanel`).
- **RecordsPage** — таблица рекордов.
- **RecordDetailPage** — детали рекорда по id.

## 4. Роутинг

| Маршрут | Страница | Описание |
|---|---|---|
| `/` | HomePage | Главная, выбор сложности |
| `/game` | GamePage | Игровой экран |
| `/game/:difficulty` | GamePage | Игра с параметром сложности |
| `/records` | RecordsPage | Таблица рекордов |
| `/records/:id` | RecordDetailPage | Детали рекорда |
## 5. Скриншоты

![Главная страница](screenshot/Main.PNG)
![Игровой экран](screenshot/small.PNG)
![Игровой экран_2](screenshot/large.PNG)
![Рекорды](screenshot/records.PNG)