# Farcaster Mini App 🚀

Interactive mini application for the Farcaster ecosystem with crypto visualization, Frames support, and Ethereum wallet integration.

## 🌟 Features

- **📱 Responsive Design** - Optimized for mobile devices
- **🔗 Farcaster SDK Integration** - Full Farcaster API support
- **💰 Wallet Support** - Ethereum wallet integration
- **🎮 Interactive Games** - Built-in mini-games and polls
- **📊 User Statistics** - Display Farcaster activity
- **🔵 Crypto Bubble Map** - Top 100 cryptocurrencies visualization with real-time data
- **🌐 Frames Support** - Compatible with Farcaster Frames

## 🚀 Быстрый старт

### Установка

1. Клонируйте репозиторий:
```bash
git clone <your-repo-url>
cd farcaster-miniapp
```

2. Установите зависимости:
```bash
npm install
```

3. Запустите локальный сервер:
```bash
npm start
```

4. Откройте браузер и перейдите по адресу: `http://localhost:3000`

### Разработка

Для разработки с автоматической перезагрузкой:
```bash
npm run dev
```

## 📁 Структура проекта

```
farcaster-miniapp/
├── index.html          # Главная страница приложения
├── styles.css          # Стили приложения
├── app.js              # Основная логика приложения
├── package.json        # Конфигурация проекта
└── README.md           # Документация
```

## 🔧 Конфигурация

### Настройка для продакшена

1. **Измените мета-теги в `index.html`:**
```html
<!-- Обновите URL на ваш домен -->
<meta name="fc:frame:image" content="https://your-domain.com/frame-image.png" />
<meta name="fc:frame:post_url" content="https://your-domain.com/api/frame" />
```

2. **Настройте SDK в `app.js`:**
```javascript
await this.sdk.init({
    appId: 'your-actual-app-id', // Замените на ваш реальный App ID
    environment: 'production'     // Измените на 'production'
});
```

3. **Создайте изображения для Frames:**
   - `frame-image.png` (1200x630px) - Изображение для превью
   - `og-image.png` (1200x630px) - Open Graph изображение

## 🎯 Основные функции

### 📊 Статистика пользователя
- Отображение информации о профиле Farcaster
- Статистика активности (посты, лайки, репосты)
- Возможность поделиться статистикой

### 💰 Интеграция с кошельком
- Подключение Ethereum кошелька
- Отображение баланса и адреса
- Отправка транзакций

### 🎮 Интерактивные игры
- **Угадай число** - Классическая игра на угадывание
- **Быстрые клики** - Тест на скорость реакции
- **Опрос дня** - Ежедневные опросы сообщества

### 🔵 Crypto Bubble Map
- **Interactive Visualization** - Top 100 cryptocurrencies displayed as animated bubbles
- **Physics Simulation** - Realistic physics with gravity and repulsion forces
- **Data Categories** - Color-coded by type: Layer 1, DeFi, Gaming, Meme, AI, Infrastructure
- **Performance Tracking** - Real-time price changes, gainers, and losers
- **Market Data** - Market cap, price, rank, and trend information
- **Export & Sharing** - Save images and share on Farcaster

## 🔌 API и интеграции

### Farcaster SDK
```javascript
// Получение информации о пользователе
const user = await sdk.getUser();

// Публикация контента
await sdk.share({
    text: "Мой пост из мини-приложения!",
    url: window.location.href
});

// Подключение кошелька
await sdk.connectWallet();
```

### Frames Integration
Приложение поддерживает Farcaster Frames через мета-теги:
```html
<meta name="fc:frame" content="vNext" />
<meta name="fc:frame:button:1" content="Запустить приложение" />
```

## 🎨 Кастомизация

### Изменение темы
Отредактируйте переменные CSS в `styles.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #ff6b6b;
}
```

### Добавление новых игр
1. Создайте новую функцию в классе `FarcasterMiniApp`
2. Добавьте игру в массив `games` в методе `startInteraction()`
3. Реализуйте логику игры

## 🚀 Деплой

### Vercel
```bash
npx vercel --prod
```

### Netlify
```bash
npx netlify deploy --prod --dir .
```

### GitHub Pages
1. Пушите код в репозиторий GitHub
2. Включите GitHub Pages в настройках репозитория
3. Выберите ветку для публикации

## 🔐 Безопасность

- Все пользовательские данные обрабатываются локально
- Интеграция с кошельком использует стандартные Web3 протоколы
- Нет хранения приватных ключей или чувствительной информации

## 🐛 Отладка

### Общие проблемы

1. **SDK не загружается**
   - Проверьте подключение к интернету
   - Убедитесь, что CDN доступен
   - Используйте демо-режим для разработки

2. **Кошелек не подключается**
   - Убедитесь, что установлен MetaMask или другой Web3 кошелек
   - Проверьте, что сайт работает по HTTPS (для продакшена)

3. **Frames не отображаются**
   - Проверьте корректность мета-тегов
   - Убедитесь, что изображения доступны по указанным URL

### Логирование
Включите подробное логирование в консоли браузера:
```javascript
// В app.js измените уровень логирования
console.log('Debug mode enabled');
```

## 📱 Тестирование

### Локальное тестирование
1. Откройте `http://localhost:3000` в браузере
2. Используйте DevTools для эмуляции мобильного устройства
3. Тестируйте все функции в демо-режиме

### Тестирование в Farcaster
1. Опубликуйте приложение на публичном URL
2. Создайте пост в Farcaster с ссылкой на приложение
3. Проверьте корректность отображения Frames

## 🤝 Вклад в проект

1. Форкните репозиторий
2. Создайте ветку для новой функции
3. Внесите изменения и протестируйте
4. Создайте Pull Request

## 📄 Лицензия

MIT License - см. файл LICENSE для подробностей.

## 🆘 Поддержка

- [Документация Farcaster](https://docs.farcaster.xyz/)
- [Farcaster Mini Apps](https://miniapps.farcaster.xyz/)
- [GitHub Issues](https://github.com/your-username/farcaster-miniapp/issues)

---

Создано с ❤️ для экосистемы Farcaster
