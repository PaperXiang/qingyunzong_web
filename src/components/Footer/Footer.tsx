import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brandInfo}>
            <div className={styles.logoGroup}>
              <div className={styles.logoPlaceholder}></div>
              <span className={styles.brandName}>青云宗</span>
            </div>
            <p className={styles.desc}>
              汇聚顶尖技术人才，打造具有前瞻性的科技产品与解决方案。
            </p>
          </div>
          
          <div className={styles.linksGrid}>
            <div className={styles.linkGroup}>
              <h4>方向</h4>
              <a href="#">英才计划</a>
              <a href="#">人形机器人</a>
              <a href="#">算法工程</a>
              <a href="#">创新实践</a>
            </div>
            <div className={styles.linkGroup}>
              <h4>关于</h4>
              <a href="#">团队介绍</a>
              <a href="#">核心成员</a>
              <a href="#">加入我们</a>
              <a href="#">联系方式</a>
            </div>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} 青云宗 (Qingyun Sect). All rights reserved.</p>
          <div className={styles.socials}>
            <a href="#">GitHub</a>
            <a href="#">Bilibili</a>
            <a href="#">WeChat</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
