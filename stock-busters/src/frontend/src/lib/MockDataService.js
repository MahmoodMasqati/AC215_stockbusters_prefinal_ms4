// MockDataService.js - For testing the report page structure

const mockReports = [
    {
        report_id: "report-001",
        title: "Q4 2024 AI-Driven Stock Recommendations",
        generated_date: "2024-11-18T10:30:00Z",
        stock_count: 12,
        chat_id: "chat-001"
    },
    {
        report_id: "report-002",
        title: "Technology Sector Analysis",
        generated_date: "2024-11-17T15:20:00Z",
        stock_count: 8,
        chat_id: "chat-002"
    },
    {
        report_id: "report-003",
        title: "Dividend Growth Opportunities",
        generated_date: "2024-11-16T09:45:00Z",
        stock_count: 15,
        chat_id: "chat-003"
    },
    {
        report_id: "report-004",
        title: "Emerging Markets Portfolio",
        generated_date: "2024-11-15T14:30:00Z",
        stock_count: 20,
        chat_id: "chat-004"
    }
];

const mockReportData = {
    "report-001": {
        report_id: "report-001",
        title: "Q4 2024 AI-Driven Stock Recommendations",
        generated_date: "2024-11-18T10:30:00Z",
        chat_id: "chat-001",
        stocks: [
            {
                symbol: "AAPL",
                sector: "Technology",
                signal: "Strong Buy",
                ai_rank: 9.5,
                sharpe: 1.85,
                cagr: 24.5,
                max_drawdown: -12.3
            },
            {
                symbol: "MSFT",
                sector: "Technology",
                signal: "Buy",
                ai_rank: 9.2,
                sharpe: 1.72,
                cagr: 22.1,
                max_drawdown: -10.8
            },
            {
                symbol: "GOOGL",
                sector: "Technology",
                signal: "Buy",
                ai_rank: 8.9,
                sharpe: 1.68,
                cagr: 21.3,
                max_drawdown: -14.2
            },
            {
                symbol: "NVDA",
                sector: "Technology",
                signal: "Strong Buy",
                ai_rank: 9.7,
                sharpe: 2.15,
                cagr: 35.8,
                max_drawdown: -18.5
            },
            {
                symbol: "JPM",
                sector: "Finance",
                signal: "Buy",
                ai_rank: 8.5,
                sharpe: 1.45,
                cagr: 18.2,
                max_drawdown: -15.6
            },
            {
                symbol: "BAC",
                sector: "Finance",
                signal: "Hold",
                ai_rank: 7.8,
                sharpe: 1.32,
                cagr: 15.4,
                max_drawdown: -16.8
            },
            {
                symbol: "JNJ",
                sector: "Healthcare",
                signal: "Buy",
                ai_rank: 8.7,
                sharpe: 1.55,
                cagr: 16.9,
                max_drawdown: -11.2
            },
            {
                symbol: "PFE",
                sector: "Healthcare",
                signal: "Hold",
                ai_rank: 7.5,
                sharpe: 1.28,
                cagr: 14.3,
                max_drawdown: -19.4
            },
            {
                symbol: "XOM",
                sector: "Energy",
                signal: "Buy",
                ai_rank: 8.3,
                sharpe: 1.48,
                cagr: 19.6,
                max_drawdown: -22.1
            },
            {
                symbol: "CVX",
                sector: "Energy",
                signal: "Hold",
                ai_rank: 7.9,
                sharpe: 1.38,
                cagr: 17.8,
                max_drawdown: -20.5
            },
            {
                symbol: "TSLA",
                sector: "Automotive",
                signal: "Strong Buy",
                ai_rank: 9.1,
                sharpe: 1.95,
                cagr: 42.3,
                max_drawdown: -35.2
            },
            {
                symbol: "AMZN",
                sector: "E-commerce",
                signal: "Buy",
                ai_rank: 8.8,
                sharpe: 1.65,
                cagr: 23.7,
                max_drawdown: -17.3
            }
        ]
    },
    "report-002": {
        report_id: "report-002",
        title: "Technology Sector Analysis",
        generated_date: "2024-11-17T15:20:00Z",
        chat_id: "chat-002",
        stocks: [
            {
                symbol: "META",
                sector: "Technology",
                signal: "Strong Buy",
                ai_rank: 9.3,
                sharpe: 1.92,
                cagr: 28.4,
                max_drawdown: -16.7
            },
            {
                symbol: "NFLX",
                sector: "Technology",
                signal: "Buy",
                ai_rank: 8.6,
                sharpe: 1.58,
                cagr: 19.8,
                max_drawdown: -21.3
            },
            {
                symbol: "AMD",
                sector: "Technology",
                signal: "Buy",
                ai_rank: 8.9,
                sharpe: 1.75,
                cagr: 26.5,
                max_drawdown: -24.8
            },
            {
                symbol: "INTC",
                sector: "Technology",
                signal: "Hold",
                ai_rank: 7.2,
                sharpe: 1.15,
                cagr: 12.3,
                max_drawdown: -18.9
            },
            {
                symbol: "CRM",
                sector: "Technology",
                signal: "Buy",
                ai_rank: 8.4,
                sharpe: 1.52,
                cagr: 20.1,
                max_drawdown: -15.4
            },
            {
                symbol: "ORCL",
                sector: "Technology",
                signal: "Hold",
                ai_rank: 7.6,
                sharpe: 1.38,
                cagr: 16.7,
                max_drawdown: -13.2
            },
            {
                symbol: "ADBE",
                sector: "Technology",
                signal: "Buy",
                ai_rank: 8.7,
                sharpe: 1.64,
                cagr: 22.9,
                max_drawdown: -17.6
            },
            {
                symbol: "CSCO",
                sector: "Technology",
                signal: "Hold",
                ai_rank: 7.4,
                sharpe: 1.25,
                cagr: 14.2,
                max_drawdown: -12.8
            }
        ]
    }
};

class MockDataService {
    static async GetReports(model, limit = 20) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        return {
            data: mockReports.slice(0, limit)
        };
    }

    static async GetReport(model, reportId) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const report = mockReportData[reportId];
        
        if (!report) {
            throw new Error('Report not found');
        }
        
        return {
            data: report
        };
    }

    static async GenerateReport(model, chatId) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const newReportId = `report-${Date.now()}`;
        const newReport = {
            report_id: newReportId,
            title: "AI-Generated Stock Recommendations",
            generated_date: new Date().toISOString(),
            stock_count: 10,
            chat_id: chatId
        };
        
        // Add mock stocks data
        mockReportData[newReportId] = {
            ...newReport,
            stocks: mockReportData["report-001"].stocks.slice(0, 10)
        };
        
        mockReports.unshift(newReport);
        
        return {
            data: newReport
        };
    }

    static async GetStockDetail(model, symbol, reportId) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Find the stock in the report
        const report = mockReportData[reportId];
        if (!report) {
            throw new Error('Report not found');
        }
        
        const stock = report.stocks.find(s => s.symbol === symbol);
        if (!stock) {
            throw new Error('Stock not found');
        }
        
        // Generate detailed stock information
        const stockDetail = {
            ...stock,
            stock_name: this.getStockName(symbol),
            company_name: this.getCompanyName(symbol),
            industry: this.getIndustry(stock.sector),
            market_cap: this.getMarketCap(symbol),
            exchange: "NASDAQ",
            description: this.getDescription(symbol),
            ai_analysis: this.getAIAnalysis(stock),
            price_data: this.generatePriceData(symbol),
            volume_data: this.generateVolumeData(symbol)
        };
        
        return {
            data: stockDetail
        };
    }

    // Helper methods for mock data generation
    static getStockName(symbol) {
        const names = {
            'AAPL': 'Apple Inc.',
            'MSFT': 'Microsoft Corporation',
            'GOOGL': 'Alphabet Inc.',
            'NVDA': 'NVIDIA Corporation',
            'JPM': 'JPMorgan Chase & Co.',
            'BAC': 'Bank of America Corporation',
            'JNJ': 'Johnson & Johnson',
            'PFE': 'Pfizer Inc.',
            'XOM': 'Exxon Mobil Corporation',
            'CVX': 'Chevron Corporation',
            'TSLA': 'Tesla, Inc.',
            'AMZN': 'Amazon.com, Inc.',
            'META': 'Meta Platforms, Inc.',
            'NFLX': 'Netflix, Inc.',
            'AMD': 'Advanced Micro Devices, Inc.',
            'INTC': 'Intel Corporation',
            'CRM': 'Salesforce, Inc.',
            'ORCL': 'Oracle Corporation',
            'ADBE': 'Adobe Inc.',
            'CSCO': 'Cisco Systems, Inc.'
        };
        return names[symbol] || `${symbol} Corporation`;
    }

    static getCompanyName(symbol) {
        return this.getStockName(symbol);
    }

    static getIndustry(sector) {
        const industries = {
            'Technology': 'Software & Services',
            'Finance': 'Banking & Financial Services',
            'Healthcare': 'Pharmaceuticals & Biotechnology',
            'Energy': 'Oil & Gas Exploration',
            'Automotive': 'Electric Vehicles',
            'E-commerce': 'Online Retail & Cloud Computing'
        };
        return industries[sector] || 'Diversified';
    }

    static getMarketCap(symbol) {
        const caps = {
            'AAPL': '$2.8T',
            'MSFT': '$2.5T',
            'GOOGL': '$1.7T',
            'NVDA': '$1.2T',
            'AMZN': '$1.5T',
            'TSLA': '$800B',
            'META': '$900B'
        };
        return caps[symbol] || '$500B';
    }

    static getDescription(symbol) {
        const descriptions = {
            'AAPL': 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide. The company is known for its innovative products including iPhone, Mac, iPad, and Apple Watch.',
            'MSFT': 'Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide. The company is a leader in cloud computing, productivity software, and enterprise solutions.',
            'GOOGL': 'Alphabet Inc. provides various products and services in the United States, Europe, the Middle East, Africa, the Asia-Pacific, Canada, and Latin America. It operates through Google Services, Google Cloud, and Other Bets segments.',
            'NVDA': 'NVIDIA Corporation is a leading designer of graphics processing units (GPUs) that enhance the experience on computing platforms. The company has become crucial for AI and machine learning applications.'
        };
        return descriptions[symbol] || 'A leading company in its sector with strong market presence and innovative products.';
    }

    static getAIAnalysis(stock) {
        const analyses = {
            'Strong Buy': [
                `Strong upward momentum with AI Rank of ${stock.ai_rank}, indicating exceptional market positioning and growth potential.`,
                `Outstanding Sharpe ratio of ${stock.sharpe?.toFixed(2)} demonstrates excellent risk-adjusted returns above industry benchmarks.`,
                `Impressive CAGR of ${stock.cagr?.toFixed(2)}% suggests sustained growth trajectory and market outperformance.`,
                `Manageable drawdown of ${Math.abs(stock.max_drawdown?.toFixed(2))}% indicates strong risk management and resilience during market volatility.`,
                `Technical indicators show bullish patterns with strong support levels and positive volume trends.`
            ],
            'Buy': [
                `Solid AI Rank of ${stock.ai_rank} reflects strong fundamentals and favorable market conditions.`,
                `Healthy Sharpe ratio of ${stock.sharpe?.toFixed(2)} indicates good risk-adjusted performance relative to sector peers.`,
                `Consistent CAGR of ${stock.cagr?.toFixed(2)}% demonstrates reliable growth and market share expansion.`,
                `Moderate drawdown of ${Math.abs(stock.max_drawdown?.toFixed(2))}% shows reasonable volatility management.`,
                `Positive sentiment analysis and institutional buying support upward price movement.`
            ],
            'Hold': [
                `Moderate AI Rank of ${stock.ai_rank} suggests stable performance with limited near-term catalysts.`,
                `Sharpe ratio of ${stock.sharpe?.toFixed(2)} indicates adequate risk-adjusted returns within acceptable ranges.`,
                `CAGR of ${stock.cagr?.toFixed(2)}% shows steady but not exceptional growth compared to market averages.`,
                `Drawdown of ${Math.abs(stock.max_drawdown?.toFixed(2))}% reflects moderate volatility and market exposure.`,
                `Technical indicators suggest consolidation phase; recommend monitoring for clearer directional signals.`
            ]
        };
        return analyses[stock.signal] || analyses['Hold'];
    }

    static generatePriceData(symbol) {
        const data = [];
        let basePrice = 100 + Math.random() * 100;
        
        for (let i = 30; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            
            const change = (Math.random() - 0.48) * 5;
            basePrice += change;
            
            const open = basePrice;
            const close = basePrice + (Math.random() - 0.5) * 3;
            const high = Math.max(open, close) + Math.random() * 2;
            const low = Math.min(open, close) - Math.random() * 2;
            
            data.push({
                date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                open: parseFloat(open.toFixed(2)),
                high: parseFloat(high.toFixed(2)),
                low: parseFloat(low.toFixed(2)),
                close: parseFloat(close.toFixed(2))
            });
        }
        
        return data;
    }

    static generateVolumeData(symbol) {
        const data = [];
        const baseVolume = 1000000 + Math.random() * 5000000;
        
        for (let i = 30; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            
            const volume = Math.floor(baseVolume * (0.8 + Math.random() * 0.4));
            
            data.push({
                date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                volume: volume,
                avg_volume: baseVolume
            });
        }
        
        return data;
    }
}

export default MockDataService;