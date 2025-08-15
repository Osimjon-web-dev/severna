import React from 'react'

export default function Map() {
  return (
    <div className="map">
      <div className="container mt-5 mb-3">
        <h3>Наши магазины</h3>
        <div className="magazin d-flex flex-lg-row flex-column gap-4">
          <button className='diyor px-3 py-2'>п.Щельяюр  </button>
          <button className='diyor px-3 py-2'>д.Вертеп</button>
          <button className='diyor px-3 py-2'>с.Краснобор</button>
          <button className='diyor px-3 py-2'>д.Диюр</button>
        </div>
        <img className=' img-fluid w-100 mt-4' src="./img/map.png" alt="" />
      </div>
    </div>
  )
}
