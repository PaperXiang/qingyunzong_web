import { useState, useEffect } from 'react';
import styles from './NavBar.module.css';

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          {/* 占位 Logo */}
          <div className={styles.logoPlaceholder}></div>
          <span className={styles.brandName}>青云宗</span>
        </div>
        
        <nav className={styles.navLinks}>
          <a href="#about" className={styles.navLink}>关于我们</a>
          <a href="#directions" className={styles.navLink}>探索方向</a>
          <a href="#members" className={styles.navLink}>成员</a>
        </nav>

        <div className={styles.actions}>
          <button className={styles.joinBtn}>加入我们</button>
        </div>
      </div>
    </header>
  );
}
