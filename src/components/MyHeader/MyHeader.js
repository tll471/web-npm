import styles from './MyHeader.module.css';

const MyHeader = () => (
  <div className={styles.MyHeader}>
    <img src="./logo.jpg" alt="logo" className={styles.picture1}></img>
      <p className={styles.text}>Компьютеры</p>
      <p className={styles.menu}>Menu</p>
  </div>
);


export default MyHeader;
