# homework-24

## Описание

Одностраничное приложение **(SPA) «Контакты»**, реализованное на **React + TypeScript**
с использованием **MobX** для управления состоянием и архитектуры **Feature-Sliced Design (FSD)**.

Проект — результат миграции с Redux/RTK Query на MobX с сохранением функционала и постепенной заменой слоёв.

---

## Основной функционал

### Контакты

- просмотр списка контактов
- фильтрация:
  - по имени (substring match)
  - по группе
- страница контакта

### Группы

- просмотр списка групп
- страница группы
- отображение контактов внутри группы

### Избранное

- добавление/удаление контакта в избранное (★/☆)
- страница избранных контактов

---

## Используемые технологии

- **React**
- **TypeScript**
- **MobX + mobx-react-lite**
- **React Router v6**
- **React Bootstrap**
- **Feature-Sliced Design (FSD)**

---

## Архитектура

Проект организован по принципам **Feature-Sliced Design (FSD)**:

- **app** — провайдеры, роутинг, глобальная конфигурация
- **shared** — переиспользуемые утилиты, API-клиент, базовые хелперы
- **entities** — доменные сущности (contact, group): types, api, model (stores), ui
- **features** — функциональные фичи (favorites, contacts-filter): ui/model/lib
- **pages** — страницы приложения

---

## Навигация

/ — список контактов

/contacts/:contactId — страница контакта

/groups — список групп

/groups/:groupId — страница группы

/favorites — избранные контакты

---

## Данные и API

По умолчанию данные берутся из файлов в `public/`:

- `public/contacts.json` → `GET /contacts.json`
- `public/groups.json` → `GET /groups.json`

---

## Переменные окружения

- `REACT_APP_API_BASE_URL` — базовый URL для запросов.
- Если не задано, запросы идут на текущий домен (`/contacts.json`, `/groups.json`).

---

## Установка и запуск

```bash
npm install
npm start
npm run build
```

---

## Управление состоянием (MobX)

В приложении используется **RootStore (MobX)**, подключённый через **RootStoreProvider**.

### Хранилища:

- ContactsStore — загрузка/кэширование списка контактов
- GroupsStore — загрузка/кэширование списка групп
- FavoritesStore — избранные контакты (ids) + toggle
- ContactsFilterStore — состояние фильтра (name, groupId)

## Назначение проекта

Проект создан в учебных целях
