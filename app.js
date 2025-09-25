// Farcaster Mini App - Основная логика приложения

class FarcasterMiniApp {
    constructor() {
        this.sdk = null;
        this.user = null;
        this.isConnected = false;
        this.cryptoData = new CryptoDataProvider();
        this.init();
    }

    async init() {
        try {
            // Инициализация Farcaster SDK
            if (typeof window.FarcasterSDK !== 'undefined') {
                this.sdk = new window.FarcasterSDK();
                await this.initializeSDK();
            } else {
                console.warn('Farcaster SDK not loaded, using demo mode');
                this.initDemoMode();
            }
            
            this.setupEventListeners();
            this.showNotification('Mini app loaded!', 'success');
        } catch (error) {
            console.error('Initialization error:', error);
            this.showNotification('App loading error', 'error');
        }
    }

    async initializeSDK() {
        try {
            // Инициализация SDK
            await this.sdk.init({
                // Конфигурация SDK
                appId: 'your-app-id',
                environment: 'development'
            });

            // Получение информации о пользователе
            this.user = await this.sdk.getUser();
            
            if (this.user) {
                this.isConnected = true;
                this.displayUserInfo();
            }
        } catch (error) {
            console.error('Ошибка инициализации SDK:', error);
        }
    }

    initDemoMode() {
        // Demo mode for development
        this.user = {
            fid: 12345,
            username: 'demo_user',
            displayName: 'Demo User',
            pfpUrl: 'https://via.placeholder.com/100',
            followerCount: 150,
            followingCount: 75
        };
        this.isConnected = true;
        this.displayUserInfo();
    }

    displayUserInfo() {
        const userInfoElement = document.getElementById('userInfo');
        const userDetailsElement = document.getElementById('userDetails');
        
        if (this.user && userInfoElement && userDetailsElement) {
            userDetailsElement.innerHTML = `
                <div class="user-detail">
                    <span>Username:</span>
                    <strong>@${this.user.username}</strong>
                </div>
                <div class="user-detail">
                    <span>Display Name:</span>
                    <strong>${this.user.displayName}</strong>
                </div>
                <div class="user-detail">
                    <span>FID:</span>
                    <strong>${this.user.fid}</strong>
                </div>
                <div class="user-detail">
                    <span>Followers:</span>
                    <strong>${this.user.followerCount || 0}</strong>
                </div>
                <div class="user-detail">
                    <span>Following:</span>
                    <strong>${this.user.followingCount || 0}</strong>
                </div>
            `;
            userInfoElement.style.display = 'block';
        }
    }

    setupEventListeners() {
        // Добавляем глобальные функции для кнопок
        window.showStats = () => this.showStats();
        window.connectWallet = () => this.connectWallet();
        window.startInteraction = () => this.startInteraction();
        window.showBubbleMap = () => this.showBubbleMap();
    }

    async showStats() {
        const contentArea = document.getElementById('content');
        contentArea.className = 'content-area active';
        
        contentArea.innerHTML = `
            <h3>📊 Статистика пользователя</h3>
            <div style="margin-top: 20px;">
                <div class="user-detail">
                    <span>Всего постов:</span>
                    <strong>${Math.floor(Math.random() * 100) + 10}</strong>
                </div>
                <div class="user-detail">
                    <span>Лайки получено:</span>
                    <strong>${Math.floor(Math.random() * 500) + 50}</strong>
                </div>
                <div class="user-detail">
                    <span>Репосты:</span>
                    <strong>${Math.floor(Math.random() * 200) + 20}</strong>
                </div>
                <div class="user-detail">
                    <span>Активность за неделю:</span>
                    <strong>${Math.floor(Math.random() * 20) + 5} постов</strong>
                </div>
            </div>
            <button class="btn btn-primary" onclick="window.app.shareStats()" style="margin-top: 15px;">
                Поделиться статистикой
            </button>
        `;
    }

    async connectWallet() {
        const contentArea = document.getElementById('content');
        contentArea.className = 'content-area active';
        
        try {
            // Симуляция подключения кошелька
            contentArea.innerHTML = `
                <h3>💰 Подключение кошелька</h3>
                <div class="loading" style="margin: 20px auto;"></div>
                <p>Подключаем ваш Ethereum кошелек...</p>
            `;

            // Симуляция задержки
            await new Promise(resolve => setTimeout(resolve, 2000));

            if (this.sdk && this.sdk.connectWallet) {
                await this.sdk.connectWallet();
            }

            contentArea.innerHTML = `
                <h3>✅ Кошелек подключен!</h3>
                <div style="margin-top: 20px;">
                    <div class="user-detail">
                        <span>Адрес:</span>
                        <strong>0x1234...5678</strong>
                    </div>
                    <div class="user-detail">
                        <span>Баланс ETH:</span>
                        <strong>${(Math.random() * 2).toFixed(3)} ETH</strong>
                    </div>
                    <div class="user-detail">
                        <span>Сеть:</span>
                        <strong>Ethereum Mainnet</strong>
                    </div>
                </div>
                <button class="btn btn-accent" onclick="window.app.sendTransaction()" style="margin-top: 15px;">
                    Отправить транзакцию
                </button>
            `;

            this.showNotification('Кошелек успешно подключен!', 'success');
        } catch (error) {
            console.error('Ошибка подключения кошелька:', error);
            contentArea.innerHTML = `
                <h3>❌ Ошибка подключения</h3>
                <p>Не удалось подключить кошелек. Попробуйте еще раз.</p>
                <button class="btn btn-secondary" onclick="window.app.connectWallet()">
                    Попробовать снова
                </button>
            `;
        }
    }

    async startInteraction() {
        const contentArea = document.getElementById('content');
        contentArea.className = 'content-area active';
        
        const games = [
            { name: 'Угадай число', emoji: '🎯', action: 'guessNumber' },
            { name: 'Быстрые клики', emoji: '⚡', action: 'clickGame' },
            { name: 'Опрос дня', emoji: '📊', action: 'dailyPoll' }
        ];

        contentArea.innerHTML = `
            <h3>🎮 Интерактивные функции</h3>
            <div style="margin-top: 20px;">
                ${games.map(game => `
                    <div class="feature-card" style="margin-bottom: 10px;">
                        <h4>${game.emoji} ${game.name}</h4>
                        <button class="btn btn-primary" onclick="window.app.startGame('${game.action}')">
                            Играть
                        </button>
                    </div>
                `).join('')}
            </div>
        `;
    }

    async startGame(gameType) {
        const contentArea = document.getElementById('content');
        
        switch (gameType) {
            case 'guessNumber':
                this.startGuessNumberGame(contentArea);
                break;
            case 'clickGame':
                this.startClickGame(contentArea);
                break;
            case 'dailyPoll':
                this.startDailyPoll(contentArea);
                break;
        }
    }

    startGuessNumberGame(container) {
        const targetNumber = Math.floor(Math.random() * 100) + 1;
        let attempts = 0;
        
        container.innerHTML = `
            <h3>🎯 Угадай число от 1 до 100</h3>
            <div style="margin: 20px 0;">
                <input type="number" id="guessInput" placeholder="Введите число" style="width: 100%; padding: 10px; border: 2px solid #ddd; border-radius: 8px; margin-bottom: 10px;">
                <button class="btn btn-primary" onclick="window.app.makeGuess(${targetNumber})">
                    Угадать
                </button>
            </div>
            <div id="guessResult" style="margin-top: 15px;"></div>
            <p style="color: #666; font-size: 14px;">Попытки: <span id="attempts">0</span></p>
        `;

        window.app.makeGuess = (target) => {
            const input = document.getElementById('guessInput');
            const result = document.getElementById('guessResult');
            const attemptsSpan = document.getElementById('attempts');
            
            const guess = parseInt(input.value);
            attempts++;
            attemptsSpan.textContent = attempts;
            
            if (guess === target) {
                result.innerHTML = `<div style="color: #4caf50; font-weight: bold;">🎉 Поздравляем! Вы угадали за ${attempts} попыток!</div>`;
                this.shareGameResult(`Угадал число за ${attempts} попыток!`);
            } else if (guess < target) {
                result.innerHTML = `<div style="color: #ff9800;">📈 Больше!</div>`;
            } else {
                result.innerHTML = `<div style="color: #ff9800;">📉 Меньше!</div>`;
            }
            
            input.value = '';
        };
    }

    startClickGame(container) {
        let score = 0;
        let timeLeft = 10;
        let gameInterval;
        
        container.innerHTML = `
            <h3>⚡ Быстрые клики</h3>
            <div style="text-align: center; margin: 20px 0;">
                <div style="font-size: 24px; margin-bottom: 10px;">Счет: <span id="score">0</span></div>
                <div style="font-size: 18px; margin-bottom: 20px;">Время: <span id="timeLeft">10</span>с</div>
                <button id="clickBtn" class="btn btn-accent" style="width: 200px; height: 200px; border-radius: 50%; font-size: 24px;">
                    КЛИК!
                </button>
            </div>
        `;

        const clickBtn = document.getElementById('clickBtn');
        const scoreSpan = document.getElementById('score');
        const timeSpan = document.getElementById('timeLeft');

        clickBtn.onclick = () => {
            score++;
            scoreSpan.textContent = score;
        };

        gameInterval = setInterval(() => {
            timeLeft--;
            timeSpan.textContent = timeLeft;
            
            if (timeLeft <= 0) {
                clearInterval(gameInterval);
                clickBtn.disabled = true;
                clickBtn.textContent = 'Игра окончена!';
                this.showNotification(`Ваш результат: ${score} кликов!`, 'success');
                this.shareGameResult(`Набрал ${score} кликов за 10 секунд!`);
            }
        }, 1000);
    }

    startDailyPoll(container) {
        const polls = [
            {
                question: 'Какая ваша любимая криптовалюта?',
                options: ['Bitcoin', 'Ethereum', 'Solana', 'Другая']
            },
            {
                question: 'Как часто вы используете DeFi?',
                options: ['Ежедневно', 'Еженедельно', 'Редко', 'Никогда']
            },
            {
                question: 'Что вам нравится в Farcaster?',
                options: ['Децентрализация', 'Сообщество', 'Технологии', 'Все сразу']
            }
        ];

        const randomPoll = polls[Math.floor(Math.random() * polls.length)];
        
        container.innerHTML = `
            <h3>📊 Опрос дня</h3>
            <div style="margin: 20px 0;">
                <h4 style="margin-bottom: 15px;">${randomPoll.question}</h4>
                ${randomPoll.options.map((option, index) => `
                    <button class="btn btn-secondary" style="margin-bottom: 8px;" onclick="window.app.vote(${index}, '${option}')">
                        ${option}
                    </button>
                `).join('')}
            </div>
        `;

        window.app.vote = (optionIndex, optionText) => {
            container.innerHTML = `
                <h3>✅ Спасибо за участие!</h3>
                <p style="margin: 20px 0;">Вы выбрали: <strong>${optionText}</strong></p>
                <div style="margin-top: 20px;">
                    <h4>Результаты опроса:</h4>
                    ${randomPoll.options.map((option, index) => {
                        const percentage = Math.floor(Math.random() * 40) + 10;
                        return `
                            <div style="margin: 8px 0;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                                    <span>${option}</span>
                                    <span>${percentage}%</span>
                                </div>
                                <div style="background: #eee; border-radius: 4px; height: 8px;">
                                    <div style="background: #667eea; width: ${percentage}%; height: 100%; border-radius: 4px;"></div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
            this.shareGameResult(`Участвовал в опросе: "${randomPoll.question}"`);
        };
    }

    async shareGameResult(result) {
        try {
            if (this.sdk && this.sdk.share) {
                await this.sdk.share({
                    text: `🎮 ${result} Попробуйте мое мини-приложение на Farcaster!`,
                    url: window.location.href
                });
            } else {
                // Fallback для демо-режима
                this.showNotification('Результат готов к публикации!', 'success');
            }
        } catch (error) {
            console.error('Ошибка публикации:', error);
        }
    }

    async shareStats() {
        try {
            if (this.sdk && this.sdk.share) {
                await this.sdk.share({
                    text: '📊 Посмотрите мою статистику в Farcaster!',
                    url: window.location.href
                });
            }
            this.showNotification('Статистика опубликована!', 'success');
        } catch (error) {
            console.error('Ошибка публикации статистики:', error);
        }
    }

    async showBubbleMap() {
        const contentArea = document.getElementById('content');
        contentArea.className = 'content-area active';
        
        // Создаем контейнер для bubble map
        contentArea.innerHTML = `
            <div class="bubble-map-container entering">
                <div class="bubble-map-header">
                    <h3 class="bubble-map-title">🔵 Crypto Bubble Map - Top 100</h3>
                    <div class="bubble-map-controls">
                        <button class="bubble-map-btn active" onclick="window.app.changeBubbleData('gainers')">Top Gainers</button>
                        <button class="bubble-map-btn" onclick="window.app.changeBubbleData('losers')">Top Losers</button>
                        <button class="bubble-map-btn" onclick="window.app.changeBubbleData('marketcap')">By Market Cap</button>
                        <button class="bubble-map-btn" onclick="window.app.changeBubbleData('defi')">DeFi</button>
                        <button class="bubble-map-btn" onclick="window.app.changeBubbleData('gaming')">Gaming</button>
                    </div>
                </div>
                
                <div class="bubble-map-canvas-container" id="bubbleMapCanvas">
                    <!-- Canvas будет создан здесь -->
                </div>
                
                <div class="bubble-legend">
                    <div class="legend-item">
                        <div class="legend-color" style="background: #667eea;"></div>
                        <span>Layer 1</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: #ff6b6b;"></div>
                        <span>DeFi</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: #4ecdc4;"></div>
                        <span>Gaming</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: #feca57;"></div>
                        <span>Meme</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: #9b59b6;"></div>
                        <span>AI</span>
                    </div>
                    <div class="legend-item">
                        <div class="legend-color" style="background: #2ecc71;"></div>
                        <span>Infrastructure</span>
                    </div>
                </div>
                
                <div class="bubble-stats">
                    <div class="bubble-stat">
                        <div class="bubble-stat-value" id="totalBubbles">20</div>
                        <div class="bubble-stat-label">Total Tokens</div>
                    </div>
                    <div class="bubble-stat">
                        <div class="bubble-stat-value" id="maxValue">89.2%</div>
                        <div class="bubble-stat-label">Max Change</div>
                    </div>
                    <div class="bubble-stat">
                        <div class="bubble-stat-value" id="avgValue">12.4%</div>
                        <div class="bubble-stat-label">Avg Change</div>
                    </div>
                    <div class="bubble-stat">
                        <div class="bubble-stat-value" id="marketCapTotal">2.1T</div>
                        <div class="bubble-stat-label">Total Market Cap</div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 15px; text-align: center;">
                <button class="btn btn-primary" onclick="window.app.refreshBubbleData()">
                    🔄 Refresh Data
                </button>
                <button class="btn btn-secondary" onclick="window.app.exportBubbleMap()" style="margin-left: 10px;">
                    📤 Share Map
                </button>
            </div>
        `;

        // Инициализируем bubble map после небольшой задержки для анимации
        setTimeout(() => {
            this.initializeBubbleMap();
        }, 300);
    }

    initializeBubbleMap() {
        try {
            // Уничтожаем предыдущую карту если она существует
            if (this.bubbleMapInstance) {
                this.bubbleMapInstance.destroy();
            }

            // Создаем новый экземпляр bubble map
            this.bubbleMapInstance = new BubbleMap('bubbleMapCanvas', {
                width: 350,
                height: 400,
                minRadius: 20,
                maxRadius: 50,
                animationSpeed: 0.03,
                repulsionForce: 2.0
            });

            // Обновляем статистику
            this.updateBubbleStats();
            
            this.showNotification('Crypto Bubble Map loaded!', 'success');
        } catch (error) {
            console.error('Bubble Map initialization error:', error);
            this.showNotification('Map loading error', 'error');
        }
    }

    changeBubbleData(type) {
        if (!this.bubbleMapInstance) return;

        // Обновляем активную кнопку
        document.querySelectorAll('.bubble-map-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');

        // Генерируем данные в зависимости от типа
        let newData;
        switch (type) {
            case 'gainers':
                newData = this.cryptoData.getTopGainers(20);
                break;
            case 'losers':
                newData = this.cryptoData.getTopLosers(20);
                break;
            case 'marketcap':
                newData = this.cryptoData.getByMarketCap(25);
                break;
            case 'defi':
                newData = this.cryptoData.getByCategory('defi', 15);
                break;
            case 'gaming':
                newData = this.cryptoData.getByCategory('gaming', 15);
                break;
            case 'ai':
                newData = this.cryptoData.getByCategory('ai', 10);
                break;
            case 'meme':
                newData = this.cryptoData.getByCategory('meme', 10);
                break;
            default:
                newData = this.cryptoData.getTopGainers(20);
        }

        // Обновляем данные в bubble map
        this.bubbleMapInstance.updateData(newData);
        this.updateBubbleStats();
        
        this.showNotification(`Data updated: ${type}`, 'success');
    }

    getCryptoDisplayData() {
        // Returns the current data for display in bubble map
        return this.cryptoData.getTopGainers(20);
    }

    refreshBubbleData() {
        if (!this.bubbleMapInstance) {
            this.showBubbleMap();
            return;
        }

        // Показываем загрузку
        this.showNotification('Refreshing crypto data...', 'success');

        // Симулируем загрузку данных
        setTimeout(() => {
            // Получаем случайную выборку криптовалют
            const randomData = this.cryptoData.getRandomSelection(25);

            this.bubbleMapInstance.updateData(randomData);
            this.updateBubbleStats();
            this.showNotification('Crypto data refreshed!', 'success');
        }, 1000);
    }

    updateBubbleStats() {
        if (!this.bubbleMapInstance) return;

        const bubbles = this.bubbleMapInstance.bubbles;
        const values = bubbles.map(b => b.data.value);
        
        const total = values.length;
        const maxValue = Math.max(...values);
        const avgValue = values.reduce((a, b) => a + b, 0) / values.length;
        
        // Calculate total market cap if available
        let totalMarketCap = 0;
        bubbles.forEach(bubble => {
            if (bubble.data.marketCap) {
                totalMarketCap += bubble.data.marketCap;
            }
        });

        // Обновляем отображение статистики
        const totalElement = document.getElementById('totalBubbles');
        const maxElement = document.getElementById('maxValue');
        const avgElement = document.getElementById('avgValue');
        const marketCapElement = document.getElementById('marketCapTotal');

        if (totalElement) totalElement.textContent = total;
        if (maxElement) maxElement.textContent = `${maxValue.toFixed(1)}%`;
        if (avgElement) avgElement.textContent = `${avgValue.toFixed(1)}%`;
        if (marketCapElement) {
            const marketCapFormatted = totalMarketCap >= 1e12 ? 
                `$${(totalMarketCap / 1e12).toFixed(1)}T` :
                `$${(totalMarketCap / 1e9).toFixed(0)}B`;
            marketCapElement.textContent = marketCapFormatted;
        }
    }

    async exportBubbleMap() {
        try {
            if (!this.bubbleMapInstance) {
                this.showNotification('Please open Bubble Map first', 'error');
                return;
            }

            // Создаем снимок canvas
            const canvas = this.bubbleMapInstance.canvas;
            const dataUrl = canvas.toDataURL('image/png');
            
            // Создаем ссылку для скачивания
            const link = document.createElement('a');
            link.download = 'farcaster-bubble-map.png';
            link.href = dataUrl;
            link.click();

            // Также готовим для публикации в Farcaster
            if (this.sdk && this.sdk.share) {
                await this.sdk.share({
                    text: '🔵 My crypto bubble map from Farcaster Mini App!',
                    url: window.location.href,
                    image: dataUrl
                });
            }

            this.showNotification('Bubble Map exported!', 'success');
        } catch (error) {
            console.error('Export error:', error);
            this.showNotification('Map export error', 'error');
        }
    }

    async sendTransaction() {
        try {
            const contentArea = document.getElementById('content');
            contentArea.innerHTML = `
                <h3>💸 Отправка транзакции</h3>
                <div class="loading" style="margin: 20px auto;"></div>
                <p>Подготовка транзакции...</p>
            `;

            // Симуляция транзакции
            await new Promise(resolve => setTimeout(resolve, 3000));

            contentArea.innerHTML = `
                <h3>✅ Транзакция отправлена!</h3>
                <div style="margin-top: 20px;">
                    <div class="user-detail">
                        <span>Hash:</span>
                        <strong>0xabcd...ef12</strong>
                    </div>
                    <div class="user-detail">
                        <span>Сумма:</span>
                        <strong>0.001 ETH</strong>
                    </div>
                    <div class="user-detail">
                        <span>Статус:</span>
                        <strong style="color: #4caf50;">Подтверждено</strong>
                    </div>
                </div>
            `;

            this.showNotification('Транзакция успешно отправлена!', 'success');
        } catch (error) {
            console.error('Ошибка транзакции:', error);
            this.showNotification('Ошибка отправки транзакции', 'error');
        }
    }

    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Инициализация приложения
window.addEventListener('DOMContentLoaded', () => {
    window.app = new FarcasterMiniApp();
});

// Обработка сообщений от родительского окна (для интеграции с Farcaster)
window.addEventListener('message', (event) => {
    if (event.data.type === 'farcaster_frame_action') {
        console.log('Получено действие от Farcaster:', event.data);
        // Обработка действий от Farcaster Frames
    }
});

// Экспорт для использования в других модулях
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FarcasterMiniApp;
}
