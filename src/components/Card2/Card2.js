import styles from './Card2.module.css';

const Card2 = () => (
  <div className={styles.Card2}>
    <p className={styles.Name}>Стационарный Ноутбук</p>
    <img src="./logo2.avif" alt="logo" className={styles.picture1}></img>
    <p className={styles.Describe}>Новый стационарный ноутбук, rtx 1080, 8 гб оперативки, белый цвет</p>
  </div>
);

export default Card2;
