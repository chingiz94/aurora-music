# Aurora Music

Современный frontend-проект на тему музыкального сервиса в стиле Spotify / Apple Music: публичный рекламный сайт и SPA-админка с glassmorphism, оранжевым акцентом, CRUD-интерфейсом и состоянием приложения.

## Стек

- Next.js 14, React, TypeScript
- TailwindCSS
- Zustand для состояния
- Recharts для аналитики
- dnd-kit для drag-and-drop
- lucide-react для иконок
- Mock/localStorage данные без собственного backend
- Apple iTunes Search API для поиска реальных треков

## Реализовано

- Публичный сайт: главная, описание сервиса, каталог, контакты
- Адаптивная навигация и мобильная версия
- Поиск и фильтры в каталоге
- Загрузка реальной музыки из iTunes Search API с локальным fallback
- Форма обратной связи с сохранением заявок в store
- Админка SPA: авторизация, dashboard, треки, артисты, плейлисты, аналитика, настройки
- CRUD для треков: создание, просмотр, изменение, удаление
- Drag-and-drop сортировка треков
- Dark/light theme
- Интерактивный график
- Loading screen, empty states, custom 404
- Анимации, hover effects, micro-interactions, glassmorphism

## Запуск

```bash
npm install
npm run dev
```

Откройте:

- Публичный сайт: `http://localhost:3000`
- Админка: `http://localhost:3000/admin`

Демо-вход в админку:

- Email: любой, например `admin@aurora.music`
- Пароль: любой от 4 символов, например `demo2026`

## Сборка

```bash
npm run build
npm run start
```

