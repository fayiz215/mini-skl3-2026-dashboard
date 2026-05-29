import Navbar from './components/Navbar';
import WeatherCard from './components/WeatherCard';
import WeatherInfo from './components/WeatherInfo';
import ForecastCard from './components/ForecastCard';
import { forecast } from './data/weatherData';
import './App.css';

function App() {
  return (
    <div className="dashboard">
      <Navbar />
      <main className="content">
        <WeatherCard />
        <WeatherInfo />
        <section className="forecast-section">
          <h3 className="forecast-title">Forecast</h3>
          <div className="forecast-list">
            {forecast.map((item) => (
              <ForecastCard
                key={item.id}
                day={item.day}
                temperature={item.temperature}
                condition={item.condition}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
