
# Лабораторна робота №3
# Горкун Ярослав ЗІПЗ 23-1

## Тема
Стилізація компонентів у Vue.js.

## Мета роботи
Ознайомитися зі стилізацією Vue-компонентів за допомогою scoped styles, CSS Modules та Transition.

## Опис проєкту
NEWSHUB — прототип новинного вебсайту, який містить:

- Головну сторінку зі списком новин.
- Сторінку перегляду повної статті.
- Сторінку About.
- Сторінку 404 для неіснуючих маршрутів.
- Рекламні блоки з модальним вікном.
- Перемикання темної та світлої теми.
- Збереження вибраної теми в LocalStorage.
- Анімацію переходів між сторінками.

## Використані технології

- Vue.js 3
- Vite
- Vue Router
- JavaScript
- CSS
- CSS Modules
- LocalStorage

## Стилізація

У проєкті використано три основні підходи:

1. Scoped Styles — локальні стилі компонентів, які не впливають на інші компоненти.
2. CSS Modules — стилі з локальними класами для модального вікна.
3. Transition — анімація переходів між сторінками та появи модального вікна.

## Запуск проєкту

Встановлення залежностей:

```bash
npm install
```

Запуск сервера розробки:

```bash
npm run dev
```

Збірка проєкту:

```bash
npm run build
```

## Структура проєкту

```text
lab3/
├── src/
│   ├── components/
│   ├── composables/
│   ├── data/
│   ├── pages/
│   ├── router/
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── screenshots/
├── index.html
├── package.json
└── README.md
```

## Скріншоти

### Головна сторінка
![Home](screenshots/home.png)

### Сторінка статті
![Article](screenshots/article.png)

### Сторінка About
![About](screenshots/about.png)

### Рекламне вікно
![Modal](screenshots/modal.png)

### Світла тема
![Light theme](screenshots/light-theme.png)


