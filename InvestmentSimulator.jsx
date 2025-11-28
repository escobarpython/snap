import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Activity, Award, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const INITIAL_CASH = 100000;

const POPULAR_STOCKS = [
  { symbol: 'AAPL', name: 'Apple Inc.' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.' },
  { symbol: 'MSFT', name: 'Microsoft Corp.' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.' },
  { symbol: 'TSLA', name: 'Tesla Inc.' },
  { symbol: 'META', name: 'Meta Platforms' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.' },
  { symbol: 'NFLX', name: 'Netflix Inc.' }
];

export default function InvestmentSimulator() {
  const [cash, setCash] = useState(INITIAL_CASH);
  const [portfolio, setPortfolio] = useState({});
  const [transactions, setTransactions] = useState([]);
  const [stockPrices, setStockPrices] = useState({});
  const [selectedStock, setSelectedStock] = useState('AAPL');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('trade');
  const [portfolioHistory, setPortfolioHistory] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [playerName, setPlayerName] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);
  const [titleIndex, setTitleIndex] = useState(0);
  const [showTooltip, setShowTooltip] = useState(null);

  const titles = ['SNAP', 'SN4P', 'SNΛP', 'SП∆P', 'SNAP'];
  
  // Animação do título
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Simular preços de ações com variação realista
  useEffect(() => {
    const generatePrice = (base) => {
      return base + (Math.random() - 0.5) * base * 0.02;
    };

    const basePrices = {
      'AAPL': 180,
      'GOOGL': 140,
      'MSFT': 370,
      'AMZN': 145,
      'TSLA': 240,
      'META': 320,
      'NVDA': 480,
      'NFLX': 450
    };

    const updatePrices = () => {
      const newPrices = {};
      Object.keys(basePrices).forEach(symbol => {
        newPrices[symbol] = parseFloat(generatePrice(basePrices[symbol]).toFixed(2));
      });
      setStockPrices(newPrices);
    };

    updatePrices();
    const interval = setInterval(updatePrices, 3000);
    return () => clearInterval(interval);
  }, []);

  // Atualizar histórico do portfólio
  useEffect(() => {
    if (Object.keys(stockPrices).length > 0) {
      const totalValue = calculateTotalValue();
      const timestamp = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      
      setPortfolioHistory(prev => {
        const updated = [...prev, { time: timestamp, value: totalValue }];
        return updated.slice(-20);
      });
    }
  }, [stockPrices]);

  const calculateTotalValue = () => {
    let portfolioValue = 0;
    Object.entries(portfolio).forEach(([symbol, qty]) => {
      portfolioValue += (stockPrices[symbol] || 0) * qty;
    });
    return cash + portfolioValue;
  };

  const calculateProfit = () => {
    return calculateTotalValue() - INITIAL_CASH;
  };

  const calculateReturn = () => {
    return ((calculateProfit() / INITIAL_CASH) * 100).toFixed(2);
  };

  const buyStock = () => {
    const price = stockPrices[selectedStock];
    const cost = price * quantity;

    if (cost > cash) {
      alert('Saldo insuficiente!');
      return;
    }

    setCash(cash - cost);
    setPortfolio({
      ...portfolio,
      [selectedStock]: (portfolio[selectedStock] || 0) + quantity
    });

    setTransactions([
      {
        type: 'COMPRA',
        symbol: selectedStock,
        quantity,
        price,
        total: cost,
        timestamp: new Date().toLocaleString('pt-BR')
      },
      ...transactions
    ]);

    setQuantity(1);
  };

  const sellStock = () => {
    if (!portfolio[selectedStock] || portfolio[selectedStock] < quantity) {
      alert('Você não possui ações suficientes!');
      return;
    }

    const price = stockPrices[selectedStock];
    const revenue = price * quantity;

    setCash(cash + revenue);
    setPortfolio({
      ...portfolio,
      [selectedStock]: portfolio[selectedStock] - quantity
    });

    setTransactions([
      {
        type: 'VENDA',
        symbol: selectedStock,
        quantity,
        price,
        total: revenue,
        timestamp: new Date().toLocaleString('pt-BR')
      },
      ...transactions
    ]);

    setQuantity(1);
  };

  const registerPlayer = () => {
    if (playerName.trim()) {
      setIsRegistered(true);
      const score = calculateTotalValue();
      const newEntry = { name: playerName, score };
      
      const updated = [...leaderboard, newEntry]
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);
      
      setLeaderboard(updated);
    }
  };

  const resetSimulation = () => {
    if (confirm('Tem certeza que deseja resetar? Todo o progresso será perdido.')) {
      setCash(INITIAL_CASH);
      setPortfolio({});
      setTransactions([]);
      setPortfolioHistory([]);
      setIsRegistered(false);
      setPlayerName('');
    }
  };

  const profit = calculateProfit();
  const returnPercent = calculateReturn();
  const totalValue = calculateTotalValue();

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-6 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/20 via-black to-blue-950/20"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-block mb-4 px-4 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-mono">
            ⚡ SIMULADOR DE INVESTIMENTOS
          </div>
          <h1 className="text-6xl md:text-7xl font-black mb-3 bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent tracking-tight transition-all duration-500">
            {titles[titleIndex]}
          </h1>
          <p className="text-slate-500 font-mono text-sm">Domine o mercado. Zero riscos. Máxima experiência.</p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-emerald-950/40 to-emerald-900/20 backdrop-blur-xl rounded-2xl p-6 border border-emerald-500/20 shadow-lg shadow-emerald-500/5 hover:shadow-emerald-500/10 transition-all duration-300 hover:scale-105 relative">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 text-xs font-mono uppercase tracking-wider">Saldo</span>
                <button 
                  onClick={() => setShowTooltip(showTooltip === 'cash' ? null : 'cash')}
                  className="text-emerald-400/60 hover:text-emerald-400 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              <div className="bg-emerald-500/20 p-2 rounded-lg">
                <DollarSign className="text-emerald-400" size={18} />
              </div>
            </div>
            {showTooltip === 'cash' && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-slate-800 border border-emerald-500/30 rounded-xl p-3 text-xs text-slate-300 z-50 shadow-xl">
                Dinheiro disponível para comprar ações
              </div>
            )}
            <p className="text-3xl font-black text-white">${cash.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          </div>

          <div className="bg-gradient-to-br from-blue-950/40 to-blue-900/20 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/20 shadow-lg shadow-blue-500/5 hover:shadow-blue-500/10 transition-all duration-300 hover:scale-105 relative">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-blue-400 text-xs font-mono uppercase tracking-wider">Patrimônio</span>
                <button 
                  onClick={() => setShowTooltip(showTooltip === 'portfolio' ? null : 'portfolio')}
                  className="text-blue-400/60 hover:text-blue-400 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              <div className="bg-blue-500/20 p-2 rounded-lg">
                <Activity className="text-blue-400" size={18} />
              </div>
            </div>
            {showTooltip === 'portfolio' && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-slate-800 border border-blue-500/30 rounded-xl p-3 text-xs text-slate-300 z-50 shadow-xl">
                Valor total do seu saldo + ações
              </div>
            )}
            <p className="text-3xl font-black text-white">${totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          </div>

          <div className={`bg-gradient-to-br ${profit >= 0 ? 'from-green-950/40 to-green-900/20 border-green-500/20 shadow-green-500/5 hover:shadow-green-500/10' : 'from-red-950/40 to-red-900/20 border-red-500/20 shadow-red-500/5 hover:shadow-red-500/10'} backdrop-blur-xl rounded-2xl p-6 border shadow-lg transition-all duration-300 hover:scale-105 relative`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`${profit >= 0 ? 'text-green-400' : 'text-red-400'} text-xs font-mono uppercase tracking-wider`}>L&P</span>
                <button 
                  onClick={() => setShowTooltip(showTooltip === 'profit' ? null : 'profit')}
                  className={`${profit >= 0 ? 'text-green-400/60 hover:text-green-400' : 'text-red-400/60 hover:text-red-400'} transition-colors`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              <div className={`${profit >= 0 ? 'bg-green-500/20' : 'bg-red-500/20'} p-2 rounded-lg`}>
                {profit >= 0 ? <TrendingUp className="text-green-400" size={18} /> : <TrendingDown className="text-red-400" size={18} />}
              </div>
            </div>
            {showTooltip === 'profit' && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-slate-800 border border-green-500/30 rounded-xl p-3 text-xs text-slate-300 z-50 shadow-xl">
                Lucro ou Prejuízo - Quanto você ganhou ou perdeu
              </div>
            )}
            <p className={`text-3xl font-black ${profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              ${Math.abs(profit).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </div>

          <div className={`bg-gradient-to-br ${returnPercent >= 0 ? 'from-yellow-950/40 to-yellow-900/20 border-yellow-500/20 shadow-yellow-500/5 hover:shadow-yellow-500/10' : 'from-orange-950/40 to-orange-900/20 border-orange-500/20 shadow-orange-500/5 hover:shadow-orange-500/10'} backdrop-blur-xl rounded-2xl p-6 border shadow-lg transition-all duration-300 hover:scale-105 relative`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`${returnPercent >= 0 ? 'text-yellow-400' : 'text-orange-400'} text-xs font-mono uppercase tracking-wider`}>Retorno</span>
                <button 
                  onClick={() => setShowTooltip(showTooltip === 'return' ? null : 'return')}
                  className={`${returnPercent >= 0 ? 'text-yellow-400/60 hover:text-yellow-400' : 'text-orange-400/60 hover:text-orange-400'} transition-colors`}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              <div className={`${returnPercent >= 0 ? 'bg-yellow-500/20' : 'bg-orange-500/20'} p-2 rounded-lg`}>
                <Award className={`${returnPercent >= 0 ? 'text-yellow-400' : 'text-orange-400'}`} size={18} />
              </div>
            </div>
            {showTooltip === 'return' && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-slate-800 border border-yellow-500/30 rounded-xl p-3 text-xs text-slate-300 z-50 shadow-xl">
                Percentual de retorno sobre o investimento inicial
              </div>
            )}
            <p className={`text-3xl font-black ${returnPercent >= 0 ? 'text-yellow-400' : 'text-orange-400'}`}>
              {returnPercent}%
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-slate-900/50 backdrop-blur-xl p-1 rounded-2xl border border-slate-800">
          {['trade', 'portfolio', 'history', 'ranking'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-6 py-3 font-bold font-mono text-sm uppercase tracking-wider rounded-xl transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-emerald-500 to-blue-500 text-white shadow-lg shadow-emerald-500/20'
                  : 'text-slate-500 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              {tab === 'trade' && '⚡ Negociar'}
              {tab === 'portfolio' && '📊 Portfólio'}
              {tab === 'history' && '📜 Histórico'}
              {tab === 'ranking' && '🏆 Ranking'}
            </button>
          ))}
        </div>

        {/* Trade Tab */}
        {activeTab === 'trade' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-800 shadow-2xl">
              <h3 className="text-2xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                Executar Operação
              </h3>
              
              <div className="mb-4">
                <label className="block text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">Selecione o Ativo</label>
                <select
                  value={selectedStock}
                  onChange={(e) => setSelectedStock(e.target.value)}
                  className="w-full bg-slate-800/80 border border-slate-700 rounded-xl p-4 text-white font-bold hover:border-emerald-500/50 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                >
                  {POPULAR_STOCKS.map(stock => (
                    <option key={stock.symbol} value={stock.symbol}>
                      {stock.symbol} - {stock.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-5 mb-4 border border-slate-700">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-mono text-sm">Preço Atual</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                    <span className="text-3xl font-black bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                      ${stockPrices[selectedStock]?.toFixed(2) || '---'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-xs font-mono text-slate-500 uppercase tracking-wider mb-2">Quantidade</label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  className="w-full bg-slate-800/80 border border-slate-700 rounded-xl p-4 text-white font-bold text-xl hover:border-blue-500/50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 rounded-xl p-5 mb-6 border border-slate-700">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 font-mono text-sm">Custo Total</span>
                  <span className="text-2xl font-black text-white">
                    ${((stockPrices[selectedStock] || 0) * quantity).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={buyStock}
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-black py-4 rounded-xl transition-all duration-300 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-105 uppercase tracking-wider"
                >
                  🚀 Comprar
                </button>
                <button
                  onClick={sellStock}
                  className="flex-1 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-black py-4 rounded-xl transition-all duration-300 shadow-lg shadow-red-500/20 hover:shadow-red-500/40 hover:scale-105 uppercase tracking-wider"
                >
                  💸 Vender
                </button>
              </div>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-800 shadow-2xl">
              <h3 className="text-2xl font-black mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Mercado ao Vivo
              </h3>
              <div className="space-y-2">
                {POPULAR_STOCKS.map(stock => (
                  <div
                    key={stock.symbol}
                    className={`bg-slate-800/60 rounded-xl p-4 flex justify-between items-center hover:bg-slate-800 transition-all cursor-pointer border ${
                      selectedStock === stock.symbol ? 'border-emerald-500/50 shadow-lg shadow-emerald-500/10' : 'border-slate-700'
                    }`}
                    onClick={() => setSelectedStock(stock.symbol)}
                  >
                    <div>
                      <p className="font-black text-lg">{stock.symbol}</p>
                      <p className="text-xs text-slate-500 font-mono">{stock.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-xl">${stockPrices[stock.symbol]?.toFixed(2) || '---'}</p>
                      <div className="flex items-center justify-end text-xs text-emerald-400 font-mono">
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1.5 animate-pulse"></div>
                        <span>AO VIVO</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Portfolio Tab */}
        {activeTab === 'portfolio' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-800 shadow-2xl">
              <h3 className="text-2xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
                Minhas Posições
              </h3>
              {Object.keys(portfolio).length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📊</div>
                  <p className="text-slate-500 font-mono">Nenhuma posição ainda</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {Object.entries(portfolio).map(([symbol, qty]) => {
                    if (qty === 0) return null;
                    const currentPrice = stockPrices[symbol] || 0;
                    const totalValue = currentPrice * qty;
                    
                    return (
                      <div key={symbol} className="bg-slate-800/60 rounded-xl p-5 border border-slate-700 hover:border-emerald-500/50 transition-all">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <p className="font-black text-xl">{symbol}</p>
                            <p className="text-sm text-slate-500 font-mono">{qty} ações</p>
                          </div>
                          <div className="text-right">
                            <p className="font-black text-lg text-emerald-400">${totalValue.toFixed(2)}</p>
                            <p className="text-xs text-slate-500 font-mono">${currentPrice.toFixed(2)}/ação</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-800 shadow-2xl">
              <h3 className="text-2xl font-black mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Gráfico de Performance
              </h3>
              {portfolioHistory.length > 1 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={portfolioHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                    <Tooltip
                      contentStyle={{ 
                        backgroundColor: '#0f172a', 
                        border: '1px solid #334155',
                        borderRadius: '12px',
                        fontWeight: 'bold'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="url(#colorGradient)" 
                      strokeWidth={3} 
                      dot={false}
                    />
                    <defs>
                      <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                    </defs>
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📈</div>
                  <p className="text-slate-500 font-mono">Aguardando dados...</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-800 shadow-2xl">
            <h3 className="text-2xl font-black mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Histórico de Transações
            </h3>
            {transactions.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📜</div>
                <p className="text-slate-500 font-mono">Nenhuma transação ainda</p>
              </div>
            ) : (
              <div className="space-y-3">
                {transactions.map((txn, idx) => (
                  <div key={idx} className="bg-slate-800/60 rounded-xl p-5 flex justify-between items-center border border-slate-700 hover:border-slate-600 transition-all">
                    <div className="flex items-center gap-4">
                      <span className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider ${
                        txn.type === 'COMPRA' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}>
                        {txn.type === 'COMPRA' ? '🚀 COMPRA' : '💸 VENDA'}
                      </span>
                      <div>
                        <p className="font-black text-lg">{txn.symbol}</p>
                        <p className="text-xs text-slate-500 font-mono">{txn.timestamp}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-lg">${txn.total.toFixed(2)}</p>
                      <p className="text-xs text-slate-500 font-mono">{txn.quantity}x ${txn.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Ranking Tab */}
        {activeTab === 'ranking' && (
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-800 shadow-2xl">
            <h3 className="text-2xl font-black mb-6 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              🏆 Leaderboard
            </h3>
            
            {!isRegistered ? (
              <div className="max-w-md mx-auto">
                <div className="text-center mb-6">
                  <div className="text-6xl mb-4">🎮</div>
                  <p className="text-slate-400 font-mono">Registre sua pontuação!</p>
                </div>
                <input
                  type="text"
                  placeholder="Digite seu nome"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full bg-slate-800/80 border border-slate-700 rounded-xl p-4 text-white font-bold mb-4 hover:border-yellow-500/50 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-500/50"
                />
                <button
                  onClick={registerPlayer}
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-black font-black py-4 rounded-xl transition-all duration-300 shadow-lg shadow-yellow-500/20 hover:shadow-yellow-500/40 hover:scale-105 uppercase tracking-wider"
                >
                  🏆 Entrar no Ranking
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {leaderboard.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🏁</div>
                    <p className="text-slate-500 font-mono">Seja o primeiro!</p>
                  </div>
                ) : (
                  leaderboard.map((entry, idx) => (
                    <div key={idx} className={`bg-slate-800/60 rounded-xl p-5 flex justify-between items-center border transition-all ${
                      idx === 0 ? 'border-yellow-500/50 shadow-lg shadow-yellow-500/20' : 
                      idx === 1 ? 'border-slate-400/50' : 
                      idx === 2 ? 'border-orange-500/50' : 'border-slate-700'
                    }`}>
                      <div className="flex items-center gap-4">
                        <span className={`text-3xl font-black ${
                          idx === 0 ? 'text-yellow-400' : 
                          idx === 1 ? 'text-slate-400' : 
                          idx === 2 ? 'text-orange-400' : 'text-slate-600'
                        }`}>
                          {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                        </span>
                        <p className="font-black text-lg">{entry.name}</p>
                      </div>
                      <p className="text-xl font-black text-emerald-400">
                        ${entry.score.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}

        {/* Reset Button */}
        <div className="mt-8 text-center">
          <button
            onClick={resetSimulation}
            className="bg-slate-800/80 hover:bg-slate-700 border border-slate-700 hover:border-red-500/50 text-slate-400 hover:text-white px-8 py-3 rounded-xl transition-all font-bold uppercase tracking-wider text-sm"
          >
            🔄 Resetar Simulação
          </button>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-center">
          <p className="text-slate-600 font-mono text-sm">
            feito por{' '}
            <a 
              href="https://instagram.com/escobarpedrooo" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 transition-colors font-bold"
            >
              @escobarpedrooo
            </a>
            {' '}// direitos de{' '}
            <span className="text-blue-400 font-bold">sterradev</span>
          </p>
        </div>
      </div>
    </div>
  );
}
