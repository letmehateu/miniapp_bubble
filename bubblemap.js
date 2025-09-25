// Bubble Map компонент для Farcaster Mini App
// Интерактивная визуализация данных в виде пузырьков

class BubbleMap {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        this.width = options.width || this.container.clientWidth || 350;
        this.height = options.height || 400;
        this.bubbles = [];
        this.animationId = null;
        this.selectedBubble = null;
        
        // Настройки
        this.options = {
            minRadius: 15,
            maxRadius: 45,
            colors: ['#667eea', '#764ba2', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'],
            animationSpeed: 0.02,
            repulsionForce: 1.5,
            gravity: 0.1,
            friction: 0.95,
            ...options
        };

        this.init();
    }

    init() {
        this.createCanvas();
        this.generateBubbles();
        this.setupEvents();
        this.startAnimation();
    }

    createCanvas() {
        // Создаем canvas элемент
        this.canvas = document.createElement('canvas');
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.canvas.style.cssText = `
            width: 100%;
            height: 100%;
            border-radius: 12px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            cursor: pointer;
        `;
        
        this.ctx = this.canvas.getContext('2d');
        this.container.appendChild(this.canvas);

        // Создаем overlay для информации
        this.overlay = document.createElement('div');
        this.overlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            pointer-events: none;
            z-index: 10;
        `;
        this.container.style.position = 'relative';
        this.container.appendChild(this.overlay);
    }

    generateBubbles() {
        // Данные для пузырьков (имитация данных Farcaster)
        const farcasterData = [
            { label: 'Посты', value: 156, category: 'content', trend: 'up' },
            { label: 'Лайки', value: 892, category: 'engagement', trend: 'up' },
            { label: 'Репосты', value: 234, category: 'engagement', trend: 'down' },
            { label: 'Подписчики', value: 421, category: 'social', trend: 'up' },
            { label: 'Комментарии', value: 167, category: 'engagement', trend: 'stable' },
            { label: 'Каналы', value: 12, category: 'social', trend: 'up' },
            { label: 'NFT', value: 7, category: 'assets', trend: 'stable' },
            { label: 'Токены', value: 3, category: 'assets', trend: 'down' },
            { label: 'Frames', value: 24, category: 'content', trend: 'up' },
            { label: 'Активность', value: 89, category: 'engagement', trend: 'up' }
        ];

        const maxValue = Math.max(...farcasterData.map(d => d.value));
        
        this.bubbles = farcasterData.map((data, index) => {
            const radius = this.options.minRadius + 
                         (data.value / maxValue) * (this.options.maxRadius - this.options.minRadius);
            
            return {
                id: index,
                x: Math.random() * (this.width - radius * 2) + radius,
                y: Math.random() * (this.height - radius * 2) + radius,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                radius: radius,
                originalRadius: radius,
                color: this.getCategoryColor(data.category),
                data: data,
                pulse: Math.random() * Math.PI * 2, // Для эффекта пульсации
                selected: false,
                alpha: 0.8
            };
        });
    }

    getCategoryColor(category) {
        const colorMap = {
            content: '#667eea',
            engagement: '#ff6b6b', 
            social: '#4ecdc4',
            assets: '#feca57'
        };
        return colorMap[category] || this.options.colors[0];
    }

    setupEvents() {
        this.canvas.addEventListener('click', (e) => this.handleClick(e));
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        
        // Обработка изменения размера
        window.addEventListener('resize', () => this.handleResize());
    }

    handleClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (this.canvas.width / rect.width);
        const y = (e.clientY - rect.top) * (this.canvas.height / rect.height);
        
        const clickedBubble = this.findBubbleAt(x, y);
        
        if (clickedBubble) {
            this.selectBubble(clickedBubble);
        } else {
            this.deselectAll();
        }
    }

    handleMouseMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) * (this.canvas.width / rect.width);
        const y = (e.clientY - rect.top) * (this.canvas.height / rect.height);
        
        const hoveredBubble = this.findBubbleAt(x, y);
        
        // Изменяем курсор
        this.canvas.style.cursor = hoveredBubble ? 'pointer' : 'default';
        
        // Эффект hover
        this.bubbles.forEach(bubble => {
            bubble.hovered = bubble === hoveredBubble;
        });
    }

    findBubbleAt(x, y) {
        return this.bubbles.find(bubble => {
            const dx = x - bubble.x;
            const dy = y - bubble.y;
            return Math.sqrt(dx * dx + dy * dy) <= bubble.radius;
        });
    }

    selectBubble(bubble) {
        // Снимаем выделение с других пузырьков
        this.bubbles.forEach(b => b.selected = false);
        
        // Выделяем новый пузырек
        bubble.selected = true;
        this.selectedBubble = bubble;
        
        // Показываем детальную информацию
        this.showBubbleDetails(bubble);
        
        // Эффект выделения
        this.animateSelection(bubble);
    }

    deselectAll() {
        this.bubbles.forEach(b => b.selected = false);
        this.selectedBubble = null;
        this.hideBubbleDetails();
    }

    showBubbleDetails(bubble) {
        const details = document.createElement('div');
        details.className = 'bubble-details';
        details.style.cssText = `
            position: absolute;
            top: 10px;
            left: 10px;
            background: rgba(255, 255, 255, 0.95);
            padding: 15px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            font-size: 12px;
            max-width: 220px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        `;
        
        const trend = bubble.data.trend === 'up' ? '📈' : 
                     bubble.data.trend === 'down' ? '📉' : '➡️';
        
        // Format price and market cap if available
        const price = bubble.data.price ? this.formatCryptoPrice(bubble.data.price) : '';
        const marketCap = bubble.data.marketCap ? this.formatMarketCap(bubble.data.marketCap) : '';
        const rank = bubble.data.rank ? `#${bubble.data.rank}` : '';
        const name = bubble.data.name || bubble.data.label;
        
        details.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                <div style="display: flex; align-items: center;">
                    <div style="width: 12px; height: 12px; background: ${bubble.color}; border-radius: 50%; margin-right: 8px;"></div>
                    <strong>${bubble.data.label}</strong>
                </div>
                ${rank ? `<span style="color: #666; font-size: 10px;">${rank}</span>` : ''}
            </div>
            <div style="color: #333; margin-bottom: 5px; font-size: 11px;">
                ${name}
            </div>
            <div style="font-size: 16px; font-weight: bold; color: #333; margin-bottom: 5px;">
                ${bubble.data.value}%
            </div>
            ${price ? `<div style="color: #666; font-size: 11px; margin-bottom: 3px;">Price: ${price}</div>` : ''}
            ${marketCap ? `<div style="color: #666; font-size: 11px; margin-bottom: 3px;">Market Cap: ${marketCap}</div>` : ''}
            <div style="color: #666; font-size: 11px;">
                ${trend} Category: ${bubble.data.category}
            </div>
            <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #eee; color: #888; font-size: 10px;">
                Click another bubble to compare
            </div>
        `;
        
        // Удаляем предыдущие детали
        this.overlay.innerHTML = '';
        this.overlay.appendChild(details);
    }

    formatCryptoPrice(price) {
        if (price < 0.01) {
            return `$${price.toFixed(6)}`;
        } else if (price < 1) {
            return `$${price.toFixed(4)}`;
        } else if (price < 100) {
            return `$${price.toFixed(2)}`;
        } else {
            return `$${Math.round(price).toLocaleString()}`;
        }
    }

    formatMarketCap(marketCap) {
        if (marketCap >= 1000000000) {
            return `$${(marketCap / 1000000000).toFixed(1)}B`;
        } else if (marketCap >= 1000000) {
            return `$${(marketCap / 1000000).toFixed(0)}M`;
        } else {
            return `$${Math.round(marketCap).toLocaleString()}`;
        }
    }

    hideBubbleDetails() {
        this.overlay.innerHTML = '';
    }

    animateSelection(bubble) {
        // Анимация выделения через изменение размера
        const originalRadius = bubble.originalRadius;
        let growing = true;
        let step = 0;
        
        const animate = () => {
            if (!bubble.selected) return;
            
            if (growing) {
                bubble.radius = originalRadius + Math.sin(step) * 5;
                step += 0.3;
                if (step >= Math.PI) {
                    growing = false;
                    step = 0;
                }
            } else {
                bubble.radius = originalRadius + Math.sin(step) * 2;
                step += 0.2;
                if (step >= Math.PI * 2) {
                    growing = true;
                    step = 0;
                }
            }
            
            requestAnimationFrame(animate);
        };
        
        animate();
    }

    updatePhysics() {
        this.bubbles.forEach((bubble, i) => {
            // Гравитация к центру
            const centerX = this.width / 2;
            const centerY = this.height / 2;
            const dx = centerX - bubble.x;
            const dy = centerY - bubble.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance > 0) {
                bubble.vx += (dx / distance) * this.options.gravity * 0.1;
                bubble.vy += (dy / distance) * this.options.gravity * 0.1;
            }
            
            // Отталкивание между пузырьками
            this.bubbles.forEach((other, j) => {
                if (i === j) return;
                
                const dx2 = other.x - bubble.x;
                const dy2 = other.y - bubble.y;
                const distance2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
                const minDistance = bubble.radius + other.radius + 10;
                
                if (distance2 < minDistance && distance2 > 0) {
                    const force = (minDistance - distance2) * this.options.repulsionForce;
                    const fx = (dx2 / distance2) * force * 0.01;
                    const fy = (dy2 / distance2) * force * 0.01;
                    
                    bubble.vx -= fx;
                    bubble.vy -= fy;
                }
            });
            
            // Применяем трение
            bubble.vx *= this.options.friction;
            bubble.vy *= this.options.friction;
            
            // Обновляем позицию
            bubble.x += bubble.vx;
            bubble.y += bubble.vy;
            
            // Границы
            if (bubble.x - bubble.radius < 0) {
                bubble.x = bubble.radius;
                bubble.vx *= -0.8;
            }
            if (bubble.x + bubble.radius > this.width) {
                bubble.x = this.width - bubble.radius;
                bubble.vx *= -0.8;
            }
            if (bubble.y - bubble.radius < 0) {
                bubble.y = bubble.radius;
                bubble.vy *= -0.8;
            }
            if (bubble.y + bubble.radius > this.height) {
                bubble.y = this.height - bubble.radius;
                bubble.vy *= -0.8;
            }
            
            // Обновляем пульсацию
            bubble.pulse += this.options.animationSpeed;
        });
    }

    draw() {
        // Очищаем canvas
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // Рисуем соединительные линии для выбранного пузырька
        if (this.selectedBubble) {
            this.drawConnections();
        }
        
        // Рисуем пузырьки
        this.bubbles.forEach(bubble => this.drawBubble(bubble));
    }

    drawConnections() {
        if (!this.selectedBubble) return;
        
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.lineWidth = 1;
        this.ctx.setLineDash([5, 5]);
        
        this.bubbles.forEach(bubble => {
            if (bubble === this.selectedBubble) return;
            
            this.ctx.beginPath();
            this.ctx.moveTo(this.selectedBubble.x, this.selectedBubble.y);
            this.ctx.lineTo(bubble.x, bubble.y);
            this.ctx.stroke();
        });
        
        this.ctx.setLineDash([]);
    }

    drawBubble(bubble) {
        const ctx = this.ctx;
        
        // Эффект пульсации
        const pulseSize = Math.sin(bubble.pulse) * 2;
        const radius = bubble.radius + pulseSize;
        
        // Градиент для пузырька
        const gradient = ctx.createRadialGradient(
            bubble.x - radius * 0.3, bubble.y - radius * 0.3, 0,
            bubble.x, bubble.y, radius
        );
        
        // Цвет в зависимости от состояния
        let baseColor = bubble.color;
        let alpha = bubble.alpha;
        
        if (bubble.selected) {
            alpha = 1;
        } else if (bubble.hovered) {
            alpha = 0.9;
        }
        
        gradient.addColorStop(0, this.hexToRgba(baseColor, alpha));
        gradient.addColorStop(1, this.hexToRgba(baseColor, alpha * 0.6));
        
        // Рисуем пузырек
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Обводка
        if (bubble.selected) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.lineWidth = 3;
            ctx.stroke();
        } else if (bubble.hovered) {
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        
        // Текст
        this.drawBubbleText(bubble, radius);
    }

    drawBubbleText(bubble, radius) {
        const ctx = this.ctx;
        
        // Настройки текста
        ctx.fillStyle = 'white';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `bold ${Math.max(10, radius * 0.25)}px Arial`;
        
        // Тень текста
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 2;
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        
        // Рисуем название
        ctx.fillText(bubble.data.label, bubble.x, bubble.y - 5);
        
        // Рисуем значение
        ctx.font = `${Math.max(8, radius * 0.2)}px Arial`;
        ctx.fillText(bubble.data.value.toString(), bubble.x, bubble.y + 8);
        
        // Сбрасываем тень
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
    }

    hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    startAnimation() {
        const animate = () => {
            this.updatePhysics();
            this.draw();
            this.animationId = requestAnimationFrame(animate);
        };
        animate();
    }

    stopAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    handleResize() {
        const newWidth = this.container.clientWidth || 350;
        const newHeight = 400;
        
        if (newWidth !== this.width || newHeight !== this.height) {
            this.width = newWidth;
            this.height = newHeight;
            this.canvas.width = this.width;
            this.canvas.height = this.height;
        }
    }

    // Публичные методы для обновления данных
    updateData(newData) {
        // Обновляем данные пузырьков
        const maxValue = Math.max(...newData.map(d => d.value));
        
        newData.forEach((data, index) => {
            if (this.bubbles[index]) {
                const newRadius = this.options.minRadius + 
                                (data.value / maxValue) * (this.options.maxRadius - this.options.minRadius);
                
                this.bubbles[index].data = data;
                this.bubbles[index].originalRadius = newRadius;
                if (!this.bubbles[index].selected) {
                    this.bubbles[index].radius = newRadius;
                }
                this.bubbles[index].color = this.getCategoryColor(data.category);
            }
        });
    }

    addBubble(data) {
        const maxValue = Math.max(...this.bubbles.map(b => b.data.value), data.value);
        const radius = this.options.minRadius + 
                      (data.value / maxValue) * (this.options.maxRadius - this.options.minRadius);
        
        const newBubble = {
            id: this.bubbles.length,
            x: Math.random() * (this.width - radius * 2) + radius,
            y: Math.random() * (this.height - radius * 2) + radius,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            radius: radius,
            originalRadius: radius,
            color: this.getCategoryColor(data.category),
            data: data,
            pulse: Math.random() * Math.PI * 2,
            selected: false,
            alpha: 0.8
        };
        
        this.bubbles.push(newBubble);
    }

    destroy() {
        this.stopAnimation();
        if (this.canvas) {
            this.canvas.remove();
        }
        if (this.overlay) {
            this.overlay.remove();
        }
    }
}

// Экспорт для использования
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BubbleMap;
}
