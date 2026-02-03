import styles from './Card1.module.css';

const Card1 = () => (
  <div className={styles.Card1}>
    <p className={styles.Name}>Игровой Ноутбук</p>
    <img src="./logo.jpg" alt="logo" className={styles.picture1}></img>
    <p className={styles.Describe}>Новый игровой ноутбук, rtx 4060, 32 гб оперативки, черный цвет</p>
  </div>
);

export default Card1;
