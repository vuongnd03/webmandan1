import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "../../../styles/body/Section2.module.css";
import img1 from "../../../assets/images/RPAHC.png";
import img2 from "../../../assets/images/AILOGISTIC.png";
import img3 from "../../../assets/images/RPASX.png";
import img4 from "../../../assets/images/RPAFINAN.png";

export default function Section2() {
  const navigate = useNavigate();

  const items = [
    {
      img: img1,
      title: "Nền tảng RPA trong quản lý hành chính công",
      path: "/aicallbot",
    },
    {
      img: img2,
      title: "RPA trong quản lý logistic",
      path: "/Rpa",
    },
    {
      img: img3,
      title: "RPA trong quản lý sản xuất",
      path: "/analystqc",
    },
    {
      img: img4,
      title: "RPA trong tài chính - kế toán",
      path: "/analystqc",
    },
  ];

  const handleCardClick = (path) => {
    navigate(path);
  };

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>GIẢI PHÁP TỰ ĐỘNG HOÁ RPA</h2>

      <div className={styles.diviline}>
        <span>
          <div></div>
          <div></div>
          <div></div>
        </span>
      </div>

      <p className={styles.subtitle}>
        Các giải pháp tự động hoá RPA nổi bật của AI SPACE
      </p>

      <div className={styles.grid}>
        {items.map((item, index) => (
          <div
            key={index}
            className={styles.card}
            onClick={() => handleCardClick(item.path)}
          >
            <div className={styles.imageWrapper}>
              <img src={item.img} alt={item.title} className={styles.image} />
            </div>
            <p className={styles.cardTitle}>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
