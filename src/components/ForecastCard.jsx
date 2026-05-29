import styles from '../styles/ForecastCard.module.css';

function ForecastCard({ day, temperature, condition }) {
  return (
    <div className={styles.card}>
      <p className={styles.day}>{day}</p>
      <p className={styles.temperature}>{temperature}</p>
      <p className={styles.condition}>{condition}</p>
    </div>
  );
}

export default ForecastCard;
