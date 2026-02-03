import styles from './Left.module.css';

const Left = () => (
  <div className={styles.Left}>
    <p className={styles.main_text}>Категории</p>
      <div className={styles.div_main}>
        <p className={styles.text}>Компьютеры</p>
        <p className={styles.text}>Лампочки</p>
        <p className={styles.text}>Ноутбуки</p>
        <p className={styles.text}>Телефоны</p>
        <p className={styles.text}>Мышки</p>
        <p className={styles.text}>Планшеты</p>
      </div>
  </div>
);

export default Left;
