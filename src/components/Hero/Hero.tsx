import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.background}>
        <div className={styles.glow} />
      </div>
      
      <div className={styles.content}>
        <h1 className={styles.title}>
          探索未知界限 <br />
          <span className={styles.highlight}>重塑技术未来</span>
        </h1>
        
        <p className={styles.subtitle}>
          我们致力于英才计划、人形机器人、算法工程与创新实践。<br />
          汇聚顶尖技术人才，打造具有前瞻性的科技产品与解决方案。
        </p>

        <div className={styles.ctaGroup}>
          <button className={styles.primaryBtn}>了解方向</button>
          <button className={styles.secondaryBtn}>联系我们</button>
        </div>
      </div>
    </section>
  );
}
