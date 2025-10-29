import React from "react";
import logo1 from "../../../assets/logo/logo11.png";
import logo2 from "../../../assets/logo/logo22.png";
import logo3 from "../../../assets/logo/logo33.png";
import logo4 from "../../../assets/logo/logo44.png";
import styles from "../../../styles/body/Section3.module.css";

export default function Section3() {
  const logos = [logo1, logo2, logo3, logo4];

  return (
    <section className={styles.section3}>
      {/* --- Tiêu đề --- */}
      <div className={styles.title}>
        <h1>Câu chuyện thành công</h1>
        <h2>
          AI SPACE đồng hành cùng các doanh nghiệp đi đầu xu thế, cung cấp các giải pháp công nghệ, hiện thực hoá mục tiêu kinh doanh
        </h2>
      </div>

      {/* --- Logo chạy ngang --- */}
      <div className={styles.logoContainer} aria-label="Đối tác AI SPACE">
        <div className={styles.logoTrack}>
          {logos.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`Đối tác ${index + 1}`}
              loading="lazy"
              className={styles.logo}
            />
          ))}
          {/* Lặp lại để tạo hiệu ứng chạy liên tục */}
          {logos.map((logo, index) => (
            <img
              key={`dup-${index}`}
              src={logo}
              alt={`Đối tác lặp ${index + 1}`}
              loading="lazy"
              className={styles.logo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
