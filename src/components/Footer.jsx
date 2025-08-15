import React from 'react'

export default function Footer() {
  return (
    <div className="footter">
      <div className="container d-flex  flex-lg-row flex-column text-lg-start text-center justify-content-between align-items-center">
        <div className="footer-logo">
          <img src="./img/folog.png" alt="" />
        </div>
        <ul className=' navbar-nav flex-lg-row flex-column gap-4'>
          <li><a href="#!" className=' nav-link fw-semibold'>О компании</a></li>
          <li><a href="#!" className=' nav-link fw-semibold'>Контакты</a></li>
          <li><a href="#!" className=' nav-link fw-semibold'>Вакансии</a></li>
          <li><a href="#!" className=' nav-link fw-semibold'>Статьи</a></li>
          <li><a href="#!" className=' nav-link fw-semibold'>Политика обработки персональных данных</a></li>
        </ul>
        <div className="emoji gap-3">
          <i class="brn fa-brands fa-instagram"></i>
          <i class="brn fa-brands fa-vk"></i>
          <i class="brn fa-brands fa-facebook"></i>
          <i class="brn fa-solid fa-book-skull"></i>
        </div>
        <div className="div">
          <p>8 800 777 33 33</p>
          <p>Дизайн <strong>zasovskiy</strong></p>
        </div>
      </div>
    </div>
  )
}
