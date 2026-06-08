import { useRef, useEffect, useState } from 'react';
import styles from './Exploration.module.css';

import robotImg from '../../assets/robot.jpg';
import robot2Img from '../../assets/robot2.jpg';
import robot3Img from '../../assets/robot3.jpg';
import robot4Img from '../../assets/robot4.jpg';
import yingcaiImg from '../../assets/yingcai.jpg';

const items = [
  {
    title: '2026年中学生英才计划',
    category: '英才计划',
    description: '青云宗多名成员成功入选“2026年中学生英才计划”，展现出团队在计算机科学领域扎实的专业能力与持续成长的创新潜力。',
    images: [yingcaiImg],
    className: styles.cardLarge, // span 2 columns
  },
  {
    title: '人形机器人足球 3v3',
    category: '智能控制与协作',
    description: '积极参与北京市朝阳区人形机器人足球 3v3 项目，在智能控制、机器人协作与算法实践中不断探索，持续优化双足机器人的步态与决策算法，展现团队在人工智能与机器人技术方向的顶尖实践能力。',
    images: [robotImg, robot2Img, robot3Img, robot4Img],
    className: styles.cardLarge, // span 2 columns
  }
];

function ImageCarousel({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000); // 4 seconds per image
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className={styles.carouselWrapper}>
      {images.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`carousel-${index}`}
          className={`${styles.bgImage} ${index === currentIndex ? styles.active : ''}`}
        />
      ))}
    </div>
  );
}

export function Exploration() {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="directions" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>探索与成果</h2>
          <p className={styles.subtitle}>跨越前沿领域，我们将每一次奇思妙想转化为真实的突破</p>
        </div>
        
        <div className={styles.grid}>
          {items.map((item, index) => (
            <div 
              key={index} 
              className={`${styles.card} ${styles.imageCard} ${item.className}`}
              ref={(el) => { cardsRef.current[index] = el; }}
              onMouseMove={(e) => handleMouseMove(e, index)}
            >
              <div className={styles.cardGlow} />
              
              <ImageCarousel images={item.images} />
              
              <div className={styles.overlay} />
              <div className={styles.cardContent}>
                <span className={styles.categoryBadge}>{item.category}</span>
                <div className={styles.textContent}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
