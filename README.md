# Weather

Веб-приложение для отображения текущей погоды, прогноза и аналитики по выбранному городу.  
Проект разработан в рамках курсовой работы с использованием React и микросервисной архитектуры.

## Назначение системы

Приложение предназначено для получения и визуализации:
- текущей погоды;
- прогноза погоды на несколько дней;
- аналитики средней температуры по дням.

Источником данных является сервис OpenWeatherMap.

## Используемые технологии

Frontend:
- React
- TypeScript
- Redux Toolkit Query
- Material UI
- Recharts

Backend:
- Node.js
- Express
- Axios
- Микросервисная архитектура

## Запуск проекта

### Установка зависимостей

### `npm install`

Запуск серверной части

В отдельных терминалах выполнить:

### `node src/weather-platform/weather-data-service/index.js`
### `node src/weather-platform/weather-analytics-service/index.js`
### `node src/weather-platform/api-gateway/index.js`

Запуск клиентской части

### `npm start`