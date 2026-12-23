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
| react-router-dom | ^6.22.0 | Роутинг |
| typescript | ^5.4.0 | Типизация |
| vite | ^5.2.0 | Сборка и dev-сервер |
| @vitejs/plugin-react | ^4.2.0 | Vite-плагин для React |
| jest | ^30.0.0 | Тесты |
| ts-jest | ^29.1.0 | Jest + TypeScript |
| @testing-library/react | ^14.2.0 | Тесты React-компонентов |
| @testing-library/jest-dom | ^6.4.0 | Матчеры DOM |
| eslint | ^9.0.0 | Линтер |
| typescript-eslint | ^8.0.0 | ESLint для TS |
| eslint-plugin-react | ^7.34.0 | ESLint для React |
| globals | ^15.0.0 | Глобальные переменные ESLint |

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
- **NotFoundPage** — 404.

## 4. Роутинг

| Маршрут | Страница | Описание |
|---|---|---|
| `/` | HomePage | Главная, выбор сложности |
| `/game` | GamePage | Игровой экран |
| `/game/:difficulty` | GamePage | Игра с параметром сложности |
| `/records` | RecordsPage | Таблица рекордов |
| `/records/:id` | RecordDetailPage | Детали рекорда |
## 5. Скриншоты

![Главная страница](screenshot/Main.png)
![Игровой экран](screenshot/small.png)
![Игровой экран_2](screenshot/large.png)
![Рекорды](screenshot/records.png)