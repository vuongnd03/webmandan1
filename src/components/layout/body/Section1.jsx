import React from "react";
import { Link } from "react-router-dom";
import img1 from "../../../assets/images/AICB.jpg";
import img2 from "../../../assets/images/callbotai.jpg";
import img3 from "../../../assets/images/aispaceqc.jpg";
import styles from "../../../styles/body/Section1.module.css";

export default function Section1() {
  const items = [
    {
      img: img1,
      title: "AI Callbot nền tảng cho Telesale & Chăm sóc khách hàng",
      path: "/aicallbot",
    },
    {
      img: img2,
      title: "OMIQC - Nền tảng chăm sóc khách hàng đa kênh AI",
      path: "/omicxai",
    },
    {
      img: img3,
      title: "CallBot QC - Nền tảng giám sát tổng đài thông minh",
      path: "/analystqc",
    },
  ];

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>GIẢI PHÁP CÔNG NGHỆ AI</h2>
      <p className={styles.subtitle}>
        Các giải pháp Công nghệ AI nổi bật của AI SPACE
      </p>

      <div className={styles.cardContainer}>
        {items.map((item, index) => (
          <div className={styles.cardItem} key={index}>
            <Link to={item.path} className={styles.cardLink}>
              <div className={styles.cardWrapper}>
                <div className={styles.imageWrapper}>
                  <img
                    src={item.img}
                    alt={item.title}
                    className={styles.image}
                  />
                </div>
                <p className={styles.cardTitle}>{item.title}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
