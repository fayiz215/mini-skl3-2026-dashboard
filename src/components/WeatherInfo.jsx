import { weatherData } from '../data/weatherData';
import styles from '../styles/WeatherInfo.module.css';

function WeatherInfo() {
  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <span className={styles.label}>Humidity</span>
        <span className={styles.value}>{weatherData.humidity}</span>
      </div>
      <div className={styles.item}>
        <span className={styles.label}>Wind</span>
        <span className={styles.value}>{weatherData.wind}</span>
      </div>
      <div className={styles.item}>
        <span className={styles.label}>Pressure</span>
        <span className={styles.value}>{weatherData.pressure}</span>
      </div>
    </div>
  );
}

export default WeatherInfo;
