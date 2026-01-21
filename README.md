# Clone Spotify - Music Streaming Application

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.0-cyan)
![License](https://img.shields.io/badge/license-MIT-green)

## 📖 Sobre o Projeto

Aplicação front-end inspirada no Spotify, desenvolvida com **React** e **Tailwind CSS**. O projeto consome a API pública do **Deezer** para exibição de músicas e reprodução de previews de áudio (30 segundos), utilizando **Context API** para gerenciamento de estado global.

Desenvolvido com foco em **arquitetura escalável**, **boas práticas** e **experiência do usuário profissional**.

🔗 **[Demo ao vivo](https://clone-spotify-ruby-sigma.vercel.app/)** _(adicione o link após deploy)_

---

## ✨ Funcionalidades

- ✅ Listagem dinâmica de músicas via API Deezer
- ✅ Reprodução de preview de 30 segundos
- ✅ Player fixo com controles completos (Play/Pause, Next/Previous)
- ✅ Barra de progresso interativa
- ✅ Controle de volume
- ✅ Busca de músicas por termo
- ✅ Visualização em grade e lista
- ✅ Estado global com Context API
- ✅ Skeleton loading durante carregamento
- ✅ Layout totalmente responsivo
- ✅ Tratamento de erros

---

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript para construção de interfaces
- **Vite** - Build tool moderna e rápida
- **Tailwind CSS** - Framework CSS utilitário
- **React Router DOM** - Navegação entre páginas
- **Deezer API** - API pública de música
- **Context API** - Gerenciamento de estado global
- **JavaScript ES6+** - Recursos modernos do JavaScript
- **ESLint** - Análise estática de código e detecção de erros
- **Prettier** - Formatação automática e padronização de código

---

## 🎨 Paleta de Cores

| Uso | Cor | Hex |
|-----|-----|-----|
| Fundo principal | Preto esverdeado | `#121212` |
| Fundo de cards | Cinza escuro | `#181818` |
| Hover | Cinza médio | `#282828` |
| Cor primária | Verde moderno | `#1ED760` |
| Texto principal | Branco | `#FFFFFF` |
| Texto secundário | Cinza claro | `#B3B3B3` |
| Bordas/divisores | Cinza | `#2A2A2A` |

---

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Sidebar/
│   │   └── Sidebar.jsx
│   ├── Player/
│   │   └── Player.jsx
│   ├── MusicCard/
│   │   └── MusicCard.jsx
│   ├── Header/
│   │   └── Header.jsx
│   ├── PlaylistRow/
│   │   └── PlaylistRow.jsx
│   └── LoadingSkeleton/
│       └── LoadingSkeleton.jsx
├── pages/
│   ├── Home/
│   │   └── Home.jsx
│   ├── Search/
│   │   └── Search.jsx
│   └── Library/
│       └── Library.jsx
├── context/
│   └── PlayerContext.jsx
├── hooks/
│   └── usePlayer.js
├── services/
│   └── api.js
├── utils/
│   └── helpers.js
├── styles/
│   └── index.css
├── App.jsx
└── main.jsx
```

---

## 🚀 Como Executar

### Pré-requisitos

- Node.js 16+ instalado
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/clone-spotify.git
cd clone-spotify
```

2. Instale as dependências:
```bash
npm install
```

3. Crie um arquivo `.env` na raiz do projeto:
```env
VITE_API_BASE_URL=https://api.deezer.com
```

4. Execute o projeto:
```bash
npm run dev
```

5. Acesse no navegador:
```
http://localhost:3000
```

---

## 📦 Build para Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

---

## 🌐 Deploy

Este projeto está configurado para deploy na **Vercel**.

### Deploy Automático

1. Faça push para o GitHub
2. Conecte o repositório na Vercel
3. Configure as variáveis de ambiente no painel da Vercel
4. Deploy automático a cada push na branch principal

### Variáveis de Ambiente (Vercel)

```
VITE_API_BASE_URL = https://api.deezer.com
```

---

## 🏗️ Arquitetura e Boas Práticas

### Componentização
- Componentes reutilizáveis e modulares
- Separação clara entre lógica e apresentação
- Props tipadas e documentadas

### Estado Global
- Context API para gerenciamento do player
- Hook customizado `usePlayer` para acesso fácil
- Estado persistente durante navegação

### Consumo de API
- Serviço centralizado em `services/api.js`
- Tratamento de erros em todas as requisições
- Loading states para melhor UX
- Proxy CORS para acesso à API Deezer

### Código Limpo
- **ESLint** configurado com regras do React
- **Prettier** para formatação automática
- Nomes de variáveis descritivos
- Funções pequenas e focadas
- Comentários em pontos-chave
- Commits semânticos

### Comandos de Qualidade
```bash
npm run lint          # Verifica problemas no código
npm run format        # Formata código automaticamente
npm run format:check  # Verifica formatação
```

---

## 📝 Funcionalidades Detalhadas

### Player de Música
- Controles: Play, Pause, Próxima, Anterior
- Barra de progresso com seek
- Controle de volume com slider
- Exibição de capa e informações da música
- Auto-play na próxima música

### Busca
- Busca por termo (artista, música, álbum)
- Visualização em grade ou lista
- Resultados em tempo real
- Estados de loading e erro

### Biblioteca
- Lista de músicas favoritas
- Visualização em lista compacta
- Contagem total de músicas

---

## 🎯 Próximas Melhorias

- [ ] Sistema de favoritos com localStorage
- [ ] Histórico de reprodução
- [ ] Playlists personalizadas
- [ ] Tema claro/escuro
- [ ] Compartilhamento de músicas
- [ ] PWA (Progressive Web App)

---

## 👨‍💻 Autor

**Ricardo Vieira**

- GitHub: [@Ricardo-dev-00](https://github.com/Ricardo-dev-00)
- LinkedIn: [Ricardo Vieira](https://www.linkedin.com/in/ricardo-vieira-dev/)
- Portfolio: [projeto-meu-portfolio-snowy.vercel.app](https://projeto-meu-portfolio-snowy.vercel.app/)

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 🙏 Agradecimentos

- [Deezer API](https://developers.deezer.com/) pela API gratuita
- [Spotify](https://www.spotify.com/) pela inspiração de design
- Comunidade React e Tailwind CSS

---

⭐ Se este projeto foi útil, considere dar uma estrela no repositório!
