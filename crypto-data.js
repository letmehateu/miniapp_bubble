// Top 100 Cryptocurrency Data for Bubble Map
// Data includes market cap, price change, and categories

class CryptoDataProvider {
    constructor() {
        this.cryptoData = this.generateTop100CryptoData();
        this.categories = {
            'layer1': '#667eea',     // Blue - Layer 1 blockchains
            'defi': '#ff6b6b',       // Red - DeFi tokens
            'gaming': '#4ecdc4',     // Teal - Gaming/NFT
            'meme': '#feca57',       // Yellow - Meme coins
            'ai': '#9b59b6',         // Purple - AI tokens
            'infrastructure': '#2ecc71', // Green - Infrastructure
            'stablecoin': '#95a5a6'  // Gray - Stablecoins
        };
    }

    generateTop100CryptoData() {
        return [
            // Top gainers
            { symbol: 'BTC', name: 'Bitcoin', price: 67450.23, change24h: 8.45, marketCap: 1328000000000, category: 'layer1', rank: 1 },
            { symbol: 'ETH', name: 'Ethereum', price: 3892.45, change24h: 12.34, marketCap: 468000000000, category: 'layer1', rank: 2 },
            { symbol: 'SOL', name: 'Solana', price: 189.76, change24h: 24.67, marketCap: 89000000000, category: 'layer1', rank: 5 },
            { symbol: 'AVAX', name: 'Avalanche', price: 45.32, change24h: 18.92, marketCap: 17500000000, category: 'layer1', rank: 12 },
            { symbol: 'LINK', name: 'Chainlink', price: 18.45, change24h: 15.78, marketCap: 11200000000, category: 'infrastructure', rank: 15 },
            { symbol: 'UNI', name: 'Uniswap', price: 12.89, change24h: 22.45, marketCap: 7800000000, category: 'defi', rank: 18 },
            { symbol: 'AAVE', name: 'Aave', price: 156.78, change24h: 19.34, marketCap: 2400000000, category: 'defi', rank: 35 },
            { symbol: 'SAND', name: 'The Sandbox', price: 0.8945, change24h: 28.67, marketCap: 2100000000, category: 'gaming', rank: 42 },
            { symbol: 'MANA', name: 'Decentraland', price: 0.7234, change24h: 31.45, marketCap: 1350000000, category: 'gaming', rank: 58 },
            { symbol: 'FET', name: 'Fetch.ai', price: 2.34, change24h: 42.78, marketCap: 2000000000, category: 'ai', rank: 45 },
            { symbol: 'RENDER', name: 'Render Token', price: 8.92, change24h: 36.45, marketCap: 3400000000, category: 'ai', rank: 28 },
            { symbol: 'PEPE', name: 'Pepe', price: 0.00002134, change24h: 67.89, marketCap: 8900000000, category: 'meme', rank: 20 },
            { symbol: 'SHIB', name: 'Shiba Inu', price: 0.00003456, change24h: 23.45, marketCap: 20400000000, category: 'meme', rank: 11 },
            { symbol: 'DOGE', name: 'Dogecoin', price: 0.1789, change24h: 15.67, marketCap: 26100000000, category: 'meme', rank: 8 },
            { symbol: 'WIF', name: 'dogwifhat', price: 3.45, change24h: 89.23, marketCap: 3400000000, category: 'meme', rank: 29 },
            
            // Mid-tier gainers
            { symbol: 'ADA', name: 'Cardano', price: 0.6789, change24h: 9.87, marketCap: 24100000000, category: 'layer1', rank: 9 },
            { symbol: 'DOT', name: 'Polkadot', price: 8.45, change24h: 11.23, marketCap: 11800000000, category: 'layer1', rank: 16 },
            { symbol: 'MATIC', name: 'Polygon', price: 0.8934, change24h: 13.45, marketCap: 8900000000, category: 'layer1', rank: 19 },
            { symbol: 'ALGO', name: 'Algorand', price: 0.3456, change24h: 16.78, marketCap: 2700000000, category: 'layer1', rank: 38 },
            { symbol: 'ATOM', name: 'Cosmos', price: 12.34, change24h: 14.56, marketCap: 4800000000, category: 'infrastructure', rank: 24 },
            { symbol: 'ICP', name: 'Internet Computer', price: 13.45, change24h: 10.89, marketCap: 6200000000, category: 'infrastructure', rank: 22 },
            { symbol: 'COMP', name: 'Compound', price: 78.90, change24h: 17.34, marketCap: 1200000000, category: 'defi', rank: 67 },
            { symbol: 'SUSHI', name: 'SushiSwap', price: 1.89, change24h: 20.45, marketCap: 480000000, category: 'defi', rank: 89 },
            { symbol: 'CRV', name: 'Curve DAO', price: 0.7845, change24h: 18.92, marketCap: 890000000, category: 'defi', rank: 78 },
            { symbol: 'YFI', name: 'yearn.finance', price: 8945.67, change24h: 12.78, marketCap: 320000000, category: 'defi', rank: 95 },
            
            // Small gainers
            { symbol: 'ENJ', name: 'Enjin Coin', price: 0.4567, change24h: 25.89, marketCap: 780000000, category: 'gaming', rank: 82 },
            { symbol: 'AXS', name: 'Axie Infinity', price: 8.90, change24h: 19.45, marketCap: 1350000000, category: 'gaming', rank: 59 },
            { symbol: 'GALA', name: 'Gala', price: 0.0678, change24h: 33.45, marketCap: 2400000000, category: 'gaming', rank: 36 },
            { symbol: 'IMX', name: 'Immutable X', price: 2.34, change24h: 21.67, marketCap: 3600000000, category: 'gaming', rank: 27 },
            { symbol: 'OCEAN', name: 'Ocean Protocol', price: 0.8934, change24h: 29.78, marketCap: 560000000, category: 'ai', rank: 86 },
            { symbol: 'AGIX', name: 'SingularityNET', price: 0.6789, change24h: 34.56, marketCap: 890000000, category: 'ai', rank: 77 },
            { symbol: 'GRT', name: 'The Graph', price: 0.3456, change24h: 16.89, marketCap: 3200000000, category: 'infrastructure', rank: 31 },
            { symbol: 'FIL', name: 'Filecoin', price: 6.78, change24h: 8.90, marketCap: 3900000000, category: 'infrastructure', rank: 26 },
            
            // Stablecoins and large caps with small changes
            { symbol: 'USDT', name: 'Tether', price: 1.0001, change24h: 0.01, marketCap: 112000000000, category: 'stablecoin', rank: 3 },
            { symbol: 'USDC', name: 'USD Coin', price: 0.9999, change24h: -0.01, marketCap: 33000000000, category: 'stablecoin', rank: 6 },
            { symbol: 'BNB', name: 'BNB', price: 634.45, change24h: 5.67, marketCap: 93000000000, category: 'infrastructure', rank: 4 },
            { symbol: 'XRP', name: 'XRP', price: 0.6234, change24h: 3.45, marketCap: 35000000000, category: 'infrastructure', rank: 7 },
            
            // Losers
            { symbol: 'LTC', name: 'Litecoin', price: 89.45, change24h: -5.67, marketCap: 6700000000, category: 'layer1', rank: 21 },
            { symbol: 'BCH', name: 'Bitcoin Cash', price: 478.90, change24h: -8.90, marketCap: 9500000000, category: 'layer1', rank: 17 },
            { symbol: 'ETC', name: 'Ethereum Classic', price: 34.56, change24h: -12.34, marketCap: 5100000000, category: 'layer1', rank: 23 },
            { symbol: 'XMR', name: 'Monero', price: 189.67, change24h: -6.78, marketCap: 3500000000, category: 'layer1', rank: 30 },
            { symbol: 'DASH', name: 'Dash', price: 45.67, change24h: -9.45, marketCap: 540000000, category: 'layer1', rank: 87 },
            { symbol: 'ZEC', name: 'Zcash', price: 34.89, change24h: -11.23, marketCap: 560000000, category: 'layer1', rank: 85 },
            { symbol: 'LUNA', name: 'Terra Luna Classic', price: 0.0001234, change24h: -15.67, marketCap: 780000000, category: 'layer1', rank: 81 },
            { symbol: 'UST', name: 'TerraUSD Classic', price: 0.0234, change24h: -45.67, marketCap: 120000000, category: 'stablecoin', rank: 98 },
            
            // Mid-tier losers
            { symbol: 'CAKE', name: 'PancakeSwap', price: 3.45, change24h: -7.89, marketCap: 890000000, category: 'defi', rank: 76 },
            { symbol: 'ALPHA', name: 'Alpha Finance Lab', price: 0.1234, change24h: -13.45, marketCap: 78000000, category: 'defi', rank: 99 },
            { symbol: 'BADGER', name: 'Badger DAO', price: 4.56, change24h: -16.78, marketCap: 340000000, category: 'defi', rank: 93 },
            { symbol: 'CVX', name: 'Convex Finance', price: 3.89, change24h: -9.87, marketCap: 780000000, category: 'defi', rank: 80 },
            { symbol: 'LDO', name: 'Lido DAO', price: 2.67, change24h: -8.45, marketCap: 2400000000, category: 'defi', rank: 37 },
            { symbol: 'MKR', name: 'Maker', price: 2890.45, change24h: -5.23, marketCap: 2800000000, category: 'defi', rank: 33 },
            
            // Gaming losers
            { symbol: 'ALICE', name: 'My Neighbor Alice', price: 1.45, change24h: -18.90, marketCap: 340000000, category: 'gaming', rank: 92 },
            { symbol: 'TLM', name: 'Alien Worlds', price: 0.0234, change24h: -22.67, marketCap: 130000000, category: 'gaming', rank: 97 },
            { symbol: 'SLP', name: 'Smooth Love Potion', price: 0.0045, change24h: -34.56, marketCap: 56000000, category: 'gaming', rank: 100 },
            { symbol: 'COCOS', name: 'Cocos-BCX', price: 0.89, change24h: -14.23, marketCap: 120000000, category: 'gaming', rank: 96 },
            
            // Infrastructure losers
            { symbol: 'BAT', name: 'Basic Attention Token', price: 0.34, change24h: -12.45, marketCap: 510000000, category: 'infrastructure', rank: 88 },
            { symbol: 'ZRX', name: '0x', price: 0.56, change24h: -15.78, marketCap: 470000000, category: 'infrastructure', rank: 90 },
            { symbol: 'REP', name: 'Augur', price: 12.34, change24h: -19.45, marketCap: 89000000, category: 'infrastructure', rank: 91 },
            { symbol: 'KNC', name: 'Kyber Network', price: 0.78, change24h: -11.67, marketCap: 130000000, category: 'defi', rank: 94 },
            
            // Additional mid-range tokens
            { symbol: 'NEAR', name: 'NEAR Protocol', price: 6.78, change24h: 7.89, marketCap: 7400000000, category: 'layer1', rank: 13 },
            { symbol: 'VET', name: 'VeChain', price: 0.0456, change24h: 4.56, marketCap: 3300000000, category: 'infrastructure', rank: 32 },
            { symbol: 'HBAR', name: 'Hedera', price: 0.0890, change24h: 6.78, marketCap: 3200000000, category: 'infrastructure', rank: 34 },
            { symbol: 'FLOW', name: 'Flow', price: 1.23, change24h: 9.45, marketCap: 1900000000, category: 'gaming', rank: 46 },
            { symbol: 'ONE', name: 'Harmony', price: 0.0234, change24h: -4.56, marketCap: 340000000, category: 'layer1', rank: 75 },
            { symbol: 'ZIL', name: 'Zilliqa', price: 0.0345, change24h: -6.78, marketCap: 560000000, category: 'layer1', rank: 84 },
            { symbol: 'QTUM', name: 'Qtum', price: 4.56, change24h: -3.45, marketCap: 670000000, category: 'layer1', rank: 83 },
            { symbol: 'ICX', name: 'ICON', price: 0.34, change24h: -7.89, marketCap: 230000000, category: 'layer1', rank: 73 },
            
            // Additional DeFi tokens
            { symbol: 'SNX', name: 'Synthetix', price: 3.45, change24h: 8.90, marketCap: 1100000000, category: 'defi', rank: 68 },
            { symbol: 'BAL', name: 'Balancer', price: 4.56, change24h: 6.78, marketCap: 340000000, category: 'defi', rank: 72 },
            { symbol: 'REN', name: 'Ren', price: 0.0789, change24h: -8.90, marketCap: 78000000, category: 'defi', rank: 79 },
            { symbol: 'BAND', name: 'Band Protocol', price: 1.89, change24h: 5.67, marketCap: 280000000, category: 'infrastructure', rank: 74 },
            
            // Additional AI tokens
            { symbol: 'TAO', name: 'Bittensor', price: 567.89, change24h: 45.67, marketCap: 4200000000, category: 'ai', rank: 25 },
            { symbol: 'RNDR', name: 'Render Network', price: 8.92, change24h: 36.45, marketCap: 3400000000, category: 'ai', rank: 28 },
            { symbol: 'AKT', name: 'Akash Network', price: 4.56, change24h: 12.34, marketCap: 890000000, category: 'infrastructure', rank: 71 },
            
            // More layer 1s
            { symbol: 'EGLD', name: 'MultiversX', price: 45.67, change24h: 8.90, marketCap: 1200000000, category: 'layer1', rank: 65 },
            { symbol: 'KAVA', name: 'Kava', price: 1.23, change24h: 6.78, marketCap: 890000000, category: 'defi', rank: 69 },
            { symbol: 'WAVES', name: 'Waves', price: 2.34, change24h: -5.67, marketCap: 230000000, category: 'layer1', rank: 70 },
            
            // Final entries to reach 100
            { symbol: 'CHZ', name: 'Chiliz', price: 0.1234, change24h: 12.45, marketCap: 1100000000, category: 'gaming', rank: 66 },
            { symbol: 'HOT', name: 'Holo', price: 0.0023, change24h: -4.56, marketCap: 390000000, category: 'infrastructure', rank: 64 },
            { symbol: 'IOST', name: 'IOST', price: 0.0134, change24h: -6.78, marketCap: 280000000, category: 'layer1', rank: 63 },
            { symbol: 'IOTA', name: 'IOTA', price: 0.34, change24h: 3.45, marketCap: 950000000, category: 'infrastructure', rank: 62 },
            { symbol: 'ONT', name: 'Ontology', price: 0.45, change24h: -2.34, marketCap: 390000000, category: 'infrastructure', rank: 61 },
            { symbol: 'ZEN', name: 'Horizen', price: 12.34, change24h: 4.56, marketCap: 170000000, category: 'layer1', rank: 60 },
            { symbol: 'STORJ', name: 'Storj', price: 0.67, change24h: 7.89, marketCap: 280000000, category: 'infrastructure', rank: 57 },
            { symbol: 'SC', name: 'Siacoin', price: 0.0089, change24h: -3.45, marketCap: 450000000, category: 'infrastructure', rank: 56 },
            { symbol: 'DGB', name: 'DigiByte', price: 0.0234, change24h: 5.67, marketCap: 340000000, category: 'layer1', rank: 55 },
            { symbol: 'RVN', name: 'Ravencoin', price: 0.0345, change24h: -1.23, marketCap: 380000000, category: 'layer1', rank: 54 },
            { symbol: 'NANO', name: 'Nano', price: 1.23, change24h: 8.90, marketCap: 160000000, category: 'layer1', rank: 53 },
            { symbol: 'XEM', name: 'NEM', price: 0.0456, change24h: -2.34, marketCap: 410000000, category: 'layer1', rank: 52 },
            { symbol: 'DCR', name: 'Decred', price: 23.45, change24h: 3.45, marketCap: 340000000, category: 'layer1', rank: 51 },
            { symbol: 'LSK', name: 'Lisk', price: 1.45, change24h: 6.78, marketCap: 230000000, category: 'layer1', rank: 50 },
            { symbol: 'STEEM', name: 'Steem', price: 0.34, change24h: -4.56, marketCap: 120000000, category: 'layer1', rank: 49 },
            { symbol: 'ARDR', name: 'Ardor', price: 0.12, change24h: 2.34, marketCap: 140000000, category: 'layer1', rank: 48 },
            { symbol: 'STRAT', name: 'Stratis', price: 0.89, change24h: 5.67, marketCap: 89000000, category: 'layer1', rank: 47 }
        ];
    }

    getTopGainers(limit = 20) {
        return this.cryptoData
            .filter(crypto => crypto.change24h > 0)
            .sort((a, b) => b.change24h - a.change24h)
            .slice(0, limit)
            .map(crypto => ({
                label: crypto.symbol,
                name: crypto.name,
                value: Math.round(crypto.change24h * 100) / 100,
                category: crypto.category,
                trend: 'up',
                price: crypto.price,
                marketCap: crypto.marketCap,
                rank: crypto.rank
            }));
    }

    getTopLosers(limit = 20) {
        return this.cryptoData
            .filter(crypto => crypto.change24h < 0)
            .sort((a, b) => a.change24h - b.change24h)
            .slice(0, limit)
            .map(crypto => ({
                label: crypto.symbol,
                name: crypto.name,
                value: Math.abs(Math.round(crypto.change24h * 100) / 100),
                category: crypto.category,
                trend: 'down',
                price: crypto.price,
                marketCap: crypto.marketCap,
                rank: crypto.rank
            }));
    }

    getByMarketCap(limit = 50) {
        return this.cryptoData
            .sort((a, b) => b.marketCap - a.marketCap)
            .slice(0, limit)
            .map(crypto => ({
                label: crypto.symbol,
                name: crypto.name,
                value: crypto.marketCap / 1000000000, // Convert to billions
                category: crypto.category,
                trend: crypto.change24h > 0 ? 'up' : crypto.change24h < 0 ? 'down' : 'stable',
                price: crypto.price,
                change24h: crypto.change24h,
                rank: crypto.rank
            }));
    }

    getByCategory(category, limit = 20) {
        return this.cryptoData
            .filter(crypto => crypto.category === category)
            .sort((a, b) => b.marketCap - a.marketCap)
            .slice(0, limit)
            .map(crypto => ({
                label: crypto.symbol,
                name: crypto.name,
                value: Math.abs(Math.round(crypto.change24h * 100) / 100),
                category: crypto.category,
                trend: crypto.change24h > 0 ? 'up' : crypto.change24h < 0 ? 'down' : 'stable',
                price: crypto.price,
                marketCap: crypto.marketCap,
                rank: crypto.rank
            }));
    }

    getRandomSelection(limit = 25) {
        const shuffled = [...this.cryptoData].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, limit).map(crypto => ({
            label: crypto.symbol,
            name: crypto.name,
            value: Math.abs(Math.round(crypto.change24h * 100) / 100),
            category: crypto.category,
            trend: crypto.change24h > 0 ? 'up' : crypto.change24h < 0 ? 'down' : 'stable',
            price: crypto.price,
            marketCap: crypto.marketCap,
            rank: crypto.rank
        }));
    }

    getCategoryColor(category) {
        return this.categories[category] || '#95a5a6';
    }

    getAllCategories() {
        return Object.keys(this.categories);
    }

    formatPrice(price) {
        if (price < 0.01) {
            return price.toFixed(6);
        } else if (price < 1) {
            return price.toFixed(4);
        } else if (price < 100) {
            return price.toFixed(2);
        } else {
            return Math.round(price).toLocaleString();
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
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CryptoDataProvider;
}
