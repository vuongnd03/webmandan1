import React, { useState } from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import logo from '../../../assets/logo/logoaispacee.png';
import styles from '../../../styles/Header/Navbar.module.css';

const NavBar = () => {
  const [activePlatform, setActivePlatform] = useState('RPA');
  const [showDropdown, setShowDropdown] = useState(false);

  const platforms = [
    { key: 'RPA', name: 'Nền tảng RPA' },
    { key: 'AI', name: 'Nền tảng AI' },
    { key: 'SO', name: 'Nền tảng Số' },
  ];

  const products = {
    RPA: [
      { name: 'RPA hành chính công', link: '/Rpahcc' },
      { name: 'RPA logistic', link: '/Rpa' },
      { name: 'RPA Sản Xuất', link: '/Rpa' },
      { name: 'RPA Tài chính - Bảo hiểm', link: '/Rpa' },
    ],
    AI: [
      { name: 'AI Bot', link: '/analystqc' },
      { name: 'AI Hotline(BIVA)', link: '/analystqc' },
      { name: 'AI QC Agent', link: '/omicxai' },
      { name: 'CHAT bot', link: '/aicallbot' },
    ],
    SO: [{ name: 'Digital Stem Lecture', link: '/erp' }],
  };

  const handleDropdownToggle = (isOpen) => {
    setShowDropdown(isOpen);
  };

  return (
    <Navbar expand="lg" bg="light" fixed="top" className={`${styles.navbar} shadow-sm`}>
      <Container>
        {/* Logo */}
        <Navbar.Brand href="/" className={styles.navbarBrand}>
          <img src={logo} alt="AISPACE Logo" height={40} />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className={styles.centerNav}>
            <Nav.Link href="/" className={styles.navLink}>TRANG CHỦ</Nav.Link>
            <Nav.Link href="/Introduce" className={styles.navLink}>GIỚI THIỆU</Nav.Link>

            {/* ========== SẢN PHẨM ========== */}
            <NavDropdown
              title="SẢN PHẨM"
              id="products-dropdown"
              className={styles.customDropdown}
              show={showDropdown}
              onToggle={handleDropdownToggle}
              autoClose="outside" // ⬅️ chỉ đóng khi click ra ngoài
            >
              <div className={styles.dropdownMenu}>
                {/* Cột trái - nền tảng */}
                <div className={styles.platformList}>
                  {platforms.map((pf) => (
                    <button
                      key={pf.key}
                      className={`${styles.platformButton} ${activePlatform === pf.key ? styles.activePlatform : ''}`}
                      onClick={() => setActivePlatform(pf.key)}
                    >
                      {pf.name}
                    </button>
                  ))}
                </div>

                {/* Cột phải - sản phẩm con */}
                <div className={styles.productList}>
                  {products[activePlatform].map((item, index) => (
                    <a key={index} href={item.link}>
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </NavDropdown>

            {/* Các mục khác */}
            <Nav.Link href="#news" className={styles.navLink}>TIN TỨC</Nav.Link>
            <Nav.Link href="#contact" className={styles.navLink}>LIÊN HỆ</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
