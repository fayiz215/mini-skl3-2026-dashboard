# AGENTS.md

## Project: Weather Dashboard App

A React + Vite app with CSS Modules. Static local weather data (no API fetching).

### Commands
```bash
npm create vite@latest   # scaffold project
npm install               # install deps
npm run dev               # start dev server
npm run build             # production build
```

### Architecture
- `src/components/` — WeatherCard, ForecastCard, WeatherInfo, Navbar (JSX + CSS Modules)
- `src/styles/` — Component-scoped CSS modules
- `src/data/weatherData.js` — Static weather data
- Entry: `src/main.jsx`, `src/App.jsx`

### Conventions
- Each component pairs with `*.module.css` for style isolation
- No external API — all data is local static data
- Color palette: primary `#0039c8`, accent `#adff01`, dark card `#0f172a`
