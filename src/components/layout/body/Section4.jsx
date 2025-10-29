import React from "react";
import Slider from "react-slick";
import { Box, Typography, Card, CardMedia, CardContent } from "@mui/material";
import styles from "../../../styles/body/Section4.module.css";

import img1 from "../../../assets/images/imageanhgiang.png";
import img2 from "../../../assets/images/imgahgiang.jpg";
import img3 from "../../../assets/images/imgahgiang.jpg";

export default function Section4() {
  const items = [
    {
      img: img1,
      title: "Chủ Tịch HĐQT Giang Cao – Gương mặt trẻ Việt Nam tiêu biểu 2021",
      desc: "Tháng 3-2022, Tổng giám đốc Vũ Gia Luyện đã vinh dự nhận giải thưởng Gương mặt trẻ Việt Nam tiêu biểu 2021. Tối ngày 26-3-2022, lễ trao tặng ..."
    },
    {
      img: img2,
      title: "Chủ Tịch HĐQT Cao Bá Giang – Doanh nhân trẻ khởi nghiệp xuất sắc 2021",
      desc: "Cuối năm 2021, Tổng giám đốc AI SPACE đã vinh dự nhận giải thưởng Doanh nhân trẻ khởi nghiệp xuất sắc 2024 (Top 10). Ngày 26-12-2024, ..."
    },
    {
      img: img3,
      title: "Lãnh đạo AI SPACE trình bày tham luận tại Hội nghị Nghị sỹ trẻ toàn cầu 2023",
      desc: "Sáng ngày 14-9-2023, anh Cao Bá Giang – Founder của Công Ty Cổ Phần Giải Pháp Công Nghệ Thông Tin Quốc Tế (AI SPACE) đã tham gia và trình ..."
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <Box component="section" className={styles.section}>
      <Typography variant="h2" className={styles.title}>
        <h1>TIN TỨC - BÀI VIẾT</h1>
      </Typography>

      <Slider {...settings} className={styles.slider}>
        {items.map((item, index) => (
          <Card key={index} className={styles.card} elevation={3}>
            <CardMedia
              component="img"
              image={item.img}
              alt={item.title}
              className={styles.imageWrapper} 
              loading="lazy"
            />
            <CardContent className={styles.content}>
              <Typography variant="h3">{item.title}</Typography>
              <Typography variant="body2">{item.desc}</Typography>
            </CardContent>
          </Card>
        ))}
      </Slider>
    </Box>
  );
}
