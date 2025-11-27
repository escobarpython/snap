# 💸 SNAP - Simulador de Investimentos da SterraDev

> Pratique trading sem riscos. Aprenda investindo com dinheiro virtual.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-18.x-61dafb.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)

## 🎯 Overview

SNAP é um simulador de investimentos em tempo real que permite você praticar trading de ações sem arriscar dinheiro de verdade. Comece com $100k virtuais e teste suas estratégias contra o mercado.

Construído para quem quer aprender a investir de forma prática, gamificada e sem o medo de perder grana real.

**[🚀 Demo ao vivo](seu-link-aqui)**

## ✨ Features

- 💰 **Carteira Virtual** - Comece com $100.000 para investir
- 📊 **Cotações em Tempo Real** - Preços atualizados a cada 3 segundos
- 🎮 **Sistema de Ranking** - Compete com outros traders
- 📈 **Gráficos de Performance** - Visualize seu progresso ao longo do tempo
- 📜 **Histórico Completo** - Todas as suas transações registradas
- 🎨 **UI Moderna** - Design futurista e responsivo
- ❓ **Tooltips Educativos** - Aprenda os termos enquanto usa

### Ações Disponíveis

- 🍎 Apple (AAPL)
- 🔍 Google (GOOGL)
- 💻 Microsoft (MSFT)
- 📦 Amazon (AMZN)
- ⚡ Tesla (TSLA)
- 👤 Meta (META)
- 🎮 NVIDIA (NVDA)
- 🎬 Netflix (NFLX)

## 🛠️ Tech Stack

- **React** - UI library
- **Recharts** - Data visualization
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool

## 🚀 Quick Start

### Prerequisites
```bash
node >= 18.0.0
npm ou yarn
```

### Installation
```bash
# Clone o repositório
git clone https://github.com/seu-usuario/snap.git

# Entre na pasta
cd snap

# Instale as dependências
npm install

# Rode o projeto
npm run dev
```

O app vai abrir em `http://localhost:5173`

## 📁 Estrutura do Projeto
```
snap/
├── src/
│   ├── components/
│   │   └── InvestmentSimulator.jsx  # Componente principal
│   ├── App.jsx
│   └── main.jsx
├── public/
├── package.json
└── README.md
```

## 🎮 Como Usar

1. **Selecione uma ação** no menu dropdown
2. **Escolha a quantidade** que deseja comprar/vender
3. **Execute a operação** clicando em Comprar ou Vender
4. **Acompanhe sua performance** nas abas Portfólio e Histórico
5. **Entre no ranking** para competir com outros usuários

## 🔮 Roadmap

- [ ] Integração com API real (Alpha Vantage / Yahoo Finance)
- [ ] Suporte a criptomoedas
- [ ] Ordens limitadas (buy/sell at price)
- [ ] Sistema de dividendos
- [ ] Notícias do mercado
- [ ] Indicadores técnicos (RSI, MACD, etc)
- [ ] Dark/Light mode toggle
- [ ] PWA (Progressive Web App)
- [ ] Multiplayer real com WebSocket
- [ ] Achievements e badges

## 🤝 Contributing

Contribuições são bem-vindas! Se você tem ideias para melhorar o SNAP:

1. Fork o projeto
2. Crie sua feature branch (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Add: nova feature incrível'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📝 Notas Técnicas

### Simulação de Preços

Os preços das ações são simulados com variação de ±2% em relação a um preço base. A atualização acontece a cada 3 segundos para dar uma sensação de mercado real.
```javascript
const generatePrice = (base) => {
  return base + (Math.random() - 0.5) * base * 0.02;
};
```

### Storage

O app usa `useState` para gerenciar o estado. Para persistência entre sessões, considere implementar `localStorage` ou integrar com um backend.

### Performance

- Componentes otimizados com React hooks
- Histórico limitado aos últimos 20 pontos para evitar sobrecarga
- Throttling nas atualizações de preço

## 🐛 Known Issues

- Preços são simulados, não refletem o mercado real
- Ranking não persiste entre reloads
- Sem validação de portfolio negativo (você pode vender o que não tem)

## 📄 License

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Author

Feito com ❤️ por [@escobarpedrooo](https://instagram.com/escobarpedrooo)

Direitos de **sterradev**

---

### 💡 Por que construí isso?

Aprendi mais sobre investimentos praticando do que lendo teoria. SNAP nasceu da ideia de criar uma ferramenta que eu gostaria de ter quando comecei - algo visual, interativo e sem o medo de perder dinheiro real.

Se você é iniciante em investimentos, este projeto também serve como um portfólio técnico sólido. É React moderno, tem boa UX, e mostra que você sabe construir aplicações completas.

### 🎯 Para Recrutadores

Este projeto demonstra:
- ✅ Gerenciamento de estado complexo em React
- ✅ Visualização de dados com Recharts
- ✅ UI/UX moderna e responsiva
- ✅ Código limpo e organizado
- ✅ Thinking em produto (gamificação, onboarding)

**Stack:** React • Tailwind • Recharts • Vite

---

⭐ Se você achou útil, deixa uma estrela no repo!
