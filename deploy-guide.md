# 🚀 Руководство по развертыванию Farcaster Mini App

Это подробное руководство по развертыванию вашего мини-приложения на различных платформах.

## 📋 Предварительные требования

- [ ] Готовое мини-приложение (HTML, CSS, JS)
- [ ] Аккаунт на платформе развертывания
- [ ] Изображения для Frame (1200x630px)
- [ ] Домен или поддомен (для продакшена)

## 🔧 Подготовка к развертыванию

### 1. Создание изображений для Frames

Создайте следующие изображения размером 1200x630px:

```
images/
├── welcome.png          # Главное изображение приветствия
├── app-main.png         # Основной экран приложения  
├── stats-default.png    # Экран статистики
├── game-угадай.png      # Игра "Угадай число"
├── game-клики.png       # Игра "Быстрые клики"
├── game-опрос.png       # Игра "Опрос дня"
└── og-image.png         # Open Graph изображение
```

### 2. Обновление URL в коде

Замените `https://your-domain.com` на ваш реальный домен во всех файлах:

**index.html:**
```html
<meta name="fc:frame:image" content="https://ваш-домен.com/images/welcome.png" />
<meta name="fc:frame:post_url" content="https://ваш-домен.com/api/frame" />
<meta property="og:image" content="https://ваш-домен.com/images/og-image.png" />
```

**frame-api.js:**
```javascript
// Обновите все URL изображений на ваш домен
<meta name="fc:frame:image" content="https://ваш-домен.com/images/app-main.png" />
```

## 🌐 Варианты развертывания

### 1. Vercel (Рекомендуемый)

#### Простое развертывание:
```bash
# Установка Vercel CLI
npm i -g vercel

# Развертывание
vercel --prod
```

#### С API для Frames:
1. Создайте файл `vercel.json`:
```json
{
  "functions": {
    "api/frame.js": {
      "runtime": "nodejs18.x"
    }
  },
  "routes": [
    { "src": "/api/frame", "dest": "/api/frame.js" },
    { "src": "/images/(.*)", "dest": "/images/$1" },
    { "src": "/(.*)", "dest": "/$1" }
  ]
}
```

2. Создайте папку `api/` и скопируйте туда `frame-api.js`:
```bash
mkdir api
cp frame-api.js api/frame.js
```

3. Разверните:
```bash
vercel --prod
```

### 2. Netlify

#### Через CLI:
```bash
# Установка Netlify CLI
npm install -g netlify-cli

# Развертывание
netlify deploy --prod --dir .
```

#### Через Git:
1. Пушите код в GitHub репозиторий
2. Подключите репозиторий к Netlify
3. Настройте build settings:
   - Build command: `npm run build` (если есть)
   - Publish directory: `.`

#### Для API функций (Netlify Functions):
1. Создайте папку `netlify/functions/`
2. Адаптируйте API код:

```javascript
// netlify/functions/frame.js
const { handleFrameAction } = require('../../frame-api');

exports.handler = async (event, context) => {
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            body: 'Method Not Allowed'
        };
    }

    try {
        const body = JSON.parse(event.body);
        const response = await handleFrameAction({ body }, {
            setHeader: () => {},
            send: (html) => html,
            status: () => ({ json: () => {} })
        });

        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'text/html'
            },
            body: response
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Internal server error' })
        };
    }
};
```

### 3. GitHub Pages

1. Пушите код в GitHub репозиторий
2. Идите в Settings > Pages
3. Выберите источник: Deploy from a branch
4. Выберите ветку: main
5. Папка: / (root)

**Ограничения:** GitHub Pages не поддерживает серверные API, только статические файлы.

### 4. Railway

```bash
# Установка Railway CLI
npm install -g @railway/cli

# Логин
railway login

# Инициализация проекта
railway init

# Развертывание
railway up
```

### 5. Heroku

1. Создайте `Procfile`:
```
web: npx http-server . -p $PORT
```

2. Разверните:
```bash
# Установка Heroku CLI
# Логин в Heroku
heroku login

# Создание приложения
heroku create your-app-name

# Развертывание
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

## 🔧 Настройка API для Frames

### Express.js сервер

Создайте `server.js`:
```javascript
const express = require('express');
const path = require('path');
const { handleFrameAction } = require('./frame-api');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('.'));

// Frame API endpoint
app.post('/api/frame', handleFrameAction);

// Статические файлы
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

Обновите `package.json`:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "axios": "^1.6.0"
  }
}
```

### Next.js (полнофункциональное решение)

1. Создайте Next.js проект:
```bash
npx create-next-app@latest farcaster-miniapp --typescript --tailwind --app
cd farcaster-miniapp
```

2. Создайте API роут `app/api/frame/route.ts`:
```typescript
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        
        // Логика обработки Frame действий
        const html = generateFrameResponse(body);
        
        return new Response(html, {
            headers: {
                'Content-Type': 'text/html',
            },
        });
    } catch (error) {
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

function generateFrameResponse(data: any): string {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta name="fc:frame" content="vNext" />
        <meta name="fc:frame:image" content="${process.env.NEXT_PUBLIC_BASE_URL}/images/response.png" />
        <meta name="fc:frame:button:1" content="Продолжить" />
        <meta name="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_BASE_URL}/api/frame" />
    </head>
    <body>
        <h1>Frame Response</h1>
    </body>
    </html>
    `;
}
```

## 🔐 Настройка домена и HTTPS

### Кастомный домен

1. **Vercel:**
   - Перейдите в настройки проекта
   - Добавьте домен в разделе "Domains"
   - Настройте DNS записи у вашего регистратора

2. **Netlify:**
   - Перейдите в настройки сайта
   - Добавьте кастомный домен
   - Настройте DNS или используйте Netlify DNS

### SSL сертификат

Большинство платформ автоматически предоставляют SSL:
- ✅ Vercel: Автоматический SSL
- ✅ Netlify: Автоматический SSL  
- ✅ Railway: Автоматический SSL
- ⚠️ Heroku: Требует настройки для кастомных доменов

## 🧪 Тестирование после развертывания

### 1. Проверка основного сайта
- [ ] Откройте ваш домен в браузере
- [ ] Проверьте все функции мини-приложения
- [ ] Протестируйте на мобильном устройстве

### 2. Тестирование Frames

#### Валидатор Frames:
```bash
# Используйте официальный валидатор
curl -X POST "https://debugger.framesjs.org/api/validate" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://ваш-домен.com"}'
```

#### Тестирование в Warpcast:
1. Создайте пост с ссылкой на ваше приложение
2. Проверьте корректность отображения Frame
3. Протестируйте интерактивность кнопок

### 3. Мониторинг

Настройте мониторинг для отслеживания:
- Время отклика API
- Ошибки сервера
- Использование ресурсов

## 🔧 Troubleshooting

### Распространенные проблемы:

1. **Frame не отображается:**
   - Проверьте корректность мета-тегов
   - Убедитесь что изображения доступны по URL
   - Проверьте размер изображений (должен быть 1200x630px)

2. **API не работает:**
   - Проверьте логи сервера
   - Убедитесь что endpoint доступен
   - Проверьте CORS настройки

3. **Медленная загрузка:**
   - Оптимизируйте изображения
   - Используйте CDN для статических файлов
   - Проверьте производительность сервера

## 📊 Аналитика

### Отслеживание использования:

1. **Google Analytics:**
```html
<!-- Добавьте в index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

2. **Простая аналитика API:**
```javascript
// Добавьте в app.js
const trackEvent = async (event, data) => {
    try {
        await fetch('/api/analytics', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ event, data, timestamp: Date.now() })
        });
    } catch (error) {
        console.error('Analytics error:', error);
    }
};

// Отслеживание действий
trackEvent('app_started', { user_agent: navigator.userAgent });
trackEvent('game_played', { game_type: 'guess_number', score: 42 });
```

## ✅ Чеклист перед запуском

- [ ] Все изображения созданы и загружены
- [ ] URL обновлены на реальный домен
- [ ] API endpoints работают корректно
- [ ] Frame валидируется без ошибок
- [ ] Приложение протестировано в Warpcast
- [ ] Настроен мониторинг и аналитика
- [ ] Подготовлен план продвижения

---

🎉 **Поздравляем!** Ваше Farcaster мини-приложение готово к запуску!
