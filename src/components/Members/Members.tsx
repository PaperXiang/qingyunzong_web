import styles from './Members.module.css';

import zhuangzixiang from '../../assets/zhuangzixiang.png';
import yanziyue from '../../assets/yanziyue.png';
import zhangsen from '../../assets/zhangsen.png';
import sunboxuan from '../../assets/sunboxuan.png';
import guosongmei from '../../assets/guosongmei.png';
import sunsiyuan from '../../assets/sunsiyuan.png';

const members = [
  { 
    name: '庄梓翔', 
    role: '技术支持与项目 Review', 
    description: '负责青云宗 AI 技术支持与项目 Review，参与方案优化、代码审查和成果把关，为团队项目落地提供技术支持。',
    image: zhuangzixiang
  },
  { 
    name: '颜子悦', 
    role: '项目主要开发者', 
    description: '项目主要开发者，负责核心代码编写与关键功能实现，参与系统架构设计、模块开发和运行调试，为项目稳定落地提供核心技术支持。',
    image: yanziyue
  },
  { 
    name: '张森', 
    role: '项目主要开发者', 
    description: '项目主要开发者，负责核心代码编写与关键功能实现，参与系统架构设计、模块开发和运行调试，为项目稳定落地提供核心技术支持。',
    image: zhangsen
  },
  { 
    name: '孙博轩', 
    role: '指导教师', 
    description: '负责团队项目指导、技术路线把关与成果优化支持，助力青云宗成员在实践中提升计算机创新能力。',
    image: sunboxuan
  },
  { 
    name: '郭松梅', 
    role: '指导教师', 
    description: '负责团队项目指导、技术路线把关与成果优化支持，助力青云宗成员在实践中提升计算机创新能力。',
    image: guosongmei
  },
  { 
    name: '孙思远', 
    role: '机器人操作员 / 创意策划', 
    description: '负责机器人操控与实战测试，善于在项目推进中提出新思路、新方案，为青云宗的策略优化与创意实现注入灵感。',
    image: sunsiyuan
  },
];

export function Members() {
  return (
    <section id="members" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>核心成员</h2>
          <p className={styles.subtitle}>一群极客，为了同一个改变世界的目标相聚</p>
        </div>
        
        <div className={styles.grid}>
          {members.map((member, index) => (
            <div key={index} className={styles.memberCard}>
              <div className={styles.imageContainer}>
                <img src={member.image} alt={member.name} className={styles.avatar} />
                {/* 底部渐变遮罩实现下半身虚化融入背景 */}
                <div className={styles.fadeOverlay}></div>
                {/* 边缘发光和暗角效果 */}
                <div className={styles.vignette}></div>
              </div>
              
              <div className={styles.cardContent}>
                <h3 className={styles.name}>{member.name}</h3>
                <p className={styles.role}>{member.role}</p>
                <p className={styles.description}>{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
