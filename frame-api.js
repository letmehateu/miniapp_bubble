// API для обработки Farcaster Frames
// Этот файл можно использовать с Node.js серверами (Express, Next.js, Vercel и т.д.)

// Пример API endpoint для обработки Frame действий
const handleFrameAction = async (req, res) => {
    try {
        const { untrustedData, trustedData } = req.body;
        
        // Проверка подлинности запроса от Farcaster
        const isValid = await validateFrameMessage(trustedData);
        if (!isValid) {
            return res.status(400).json({ error: 'Invalid frame message' });
        }

        // Извлечение данных о пользователе и действии
        const { fid, buttonIndex, inputText } = untrustedData;
        const action = getActionFromButton(buttonIndex);

        // Обработка действия
        let responseHtml;
        switch (action) {
            case 'start_app':
                responseHtml = generateAppFrame(fid);
                break;
            case 'show_stats':
                responseHtml = generateStatsFrame(fid);
                break;
            case 'play_game':
                responseHtml = generateGameFrame(fid, inputText);
                break;
            default:
                responseHtml = generateDefaultFrame();
        }

        res.setHeader('Content-Type', 'text/html');
        res.send(responseHtml);
    } catch (error) {
        console.error('Frame API error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Валидация сообщения от Farcaster
const validateFrameMessage = async (trustedData) => {
    // Здесь должна быть логика проверки подписи сообщения
    // Используйте официальную библиотеку Farcaster для валидации
    // Пример: @farcaster/hub-nodejs
    
    try {
        // Проверка подписи message
        const message = trustedData.messageBytes;
        // const isValid = await verifyMessage(message);
        // return isValid;
        
        // Временно возвращаем true для демо
        return true;
    } catch (error) {
        console.error('Validation error:', error);
        return false;
    }
};

// Определение действия по номеру кнопки
const getActionFromButton = (buttonIndex) => {
    const actions = {
        1: 'start_app',
        2: 'show_stats', 
        3: 'play_game',
        4: 'connect_wallet'
    };
    return actions[buttonIndex] || 'default';
};

// Генерация HTML для основного экрана приложения
const generateAppFrame = (fid) => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="fc:frame" content="vNext" />
        <meta name="fc:frame:image" content="https://your-domain.com/images/app-main.png" />
        <meta name="fc:frame:button:1" content="📊 Статистика" />
        <meta name="fc:frame:button:2" content="🎮 Игры" />
        <meta name="fc:frame:button:3" content="💰 Кошелек" />
        <meta name="fc:frame:button:4" content="🔄 Обновить" />
        <meta name="fc:frame:post_url" content="https://your-domain.com/api/frame" />
        <meta name="og:title" content="Farcaster Mini App" />
        <meta name="og:description" content="Интерактивное мини-приложение" />
    </head>
    <body>
        <h1>Мини-приложение запущено!</h1>
        <p>FID пользователя: ${fid}</p>
    </body>
    </html>
    `;
};

// Генерация HTML для экрана статистики
const generateStatsFrame = (fid) => {
    // Здесь можно получить реальную статистику пользователя
    const stats = {
        posts: Math.floor(Math.random() * 100) + 10,
        likes: Math.floor(Math.random() * 500) + 50,
        followers: Math.floor(Math.random() * 200) + 20
    };

    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="fc:frame" content="vNext" />
        <meta name="fc:frame:image" content="https://your-domain.com/images/stats-${fid}.png" />
        <meta name="fc:frame:button:1" content="📤 Поделиться" />
        <meta name="fc:frame:button:2" content="🔙 Назад" />
        <meta name="fc:frame:post_url" content="https://your-domain.com/api/frame" />
        <meta name="og:title" content="Моя статистика в Farcaster" />
    </head>
    <body>
        <h1>Статистика пользователя ${fid}</h1>
        <p>Посты: ${stats.posts}</p>
        <p>Лайки: ${stats.likes}</p>
        <p>Подписчики: ${stats.followers}</p>
    </body>
    </html>
    `;
};

// Генерация HTML для игрового экрана
const generateGameFrame = (fid, input) => {
    const games = ['🎯 Угадай число', '⚡ Быстрые клики', '📊 Опрос дня'];
    const randomGame = games[Math.floor(Math.random() * games.length)];

    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="fc:frame" content="vNext" />
        <meta name="fc:frame:image" content="https://your-domain.com/images/game-${randomGame.split(' ')[1]}.png" />
        <meta name="fc:frame:button:1" content="🎮 Играть" />
        <meta name="fc:frame:button:2" content="🏆 Рекорды" />
        <meta name="fc:frame:button:3" content="🔙 Назад" />
        <meta name="fc:frame:input:text" content="Введите ваш ответ..." />
        <meta name="fc:frame:post_url" content="https://your-domain.com/api/frame" />
    </head>
    <body>
        <h1>Игра: ${randomGame}</h1>
        <p>Игрок: ${fid}</p>
        ${input ? `<p>Ваш ввод: ${input}</p>` : ''}
    </body>
    </html>
    `;
};

// Генерация HTML по умолчанию
const generateDefaultFrame = () => {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="fc:frame" content="vNext" />
        <meta name="fc:frame:image" content="https://your-domain.com/images/welcome.png" />
        <meta name="fc:frame:button:1" content="🚀 Запустить" />
        <meta name="fc:frame:post_url" content="https://your-domain.com/api/frame" />
        <meta name="og:title" content="Добро пожаловать в Mini App" />
    </head>
    <body>
        <h1>Добро пожаловать!</h1>
        <p>Нажмите кнопку чтобы начать</p>
    </body>
    </html>
    `;
};

// Экспорт для использования в разных фреймворках
module.exports = {
    handleFrameAction,
    validateFrameMessage,
    generateAppFrame,
    generateStatsFrame,
    generateGameFrame,
    generateDefaultFrame
};

// Пример использования с Express.js
/*
const express = require('express');
const app = express();

app.use(express.json());

// Основной Frame endpoint
app.post('/api/frame', handleFrameAction);

// Статический роут для приложения
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.listen(3000, () => {
    console.log('Frame API server running on port 3000');
});
*/

// Пример использования с Vercel (vercel.json)
/*
{
  "functions": {
    "api/frame.js": {
      "runtime": "nodejs18.x"
    }
  },
  "routes": [
    { "src": "/api/frame", "dest": "/api/frame.js" },
    { "src": "/(.*)", "dest": "/$1" }
  ]
}
*/
