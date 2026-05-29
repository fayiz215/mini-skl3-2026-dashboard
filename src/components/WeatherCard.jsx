import { weatherData } from '../data/weatherData';
import styles from '../styles/WeatherCard.module.css';

function WeatherCard() {
  return (
    <div className={styles.card}>
      <h2 className={styles.city}>{weatherData.city}</h2>
      <p className={styles.temperature}>{weatherData.temperature}</p>
      <p className={styles.condition}>{weatherData.condition}</p>
    </div>
  );
}

export default WeatherCard;
