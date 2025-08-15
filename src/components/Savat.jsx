import React from 'react'

export default function Savat() {
  return (
    <div className="savat">
      <div className="container mt-5 mb-5">
        <h3 className=' fw-bold'>Специальные предложения</h3>
      </div>
      <div className="container">
        <div className="row g-5 d-flex justify-content-between gx-4">
    
        <div className="col-lg-6 col-12 winn  flex-lg-row flex-column d-flex align-items-center">
          <div className="leva">
            <h3>Оформите карту «Северяночка»</h3>
            <p>И получайте бонусы при покупке в магазинах и на сайте</p>
          </div>
          <div className="yama">
            <img className=' img-fluid' src="./img/winter.png" alt="" />
          </div>
        </div>
                <div className="col-lg-6 yamal col-12 winn d-flex flex-lg-row flex-column align-items-center">
          <div className="leva">
            <h3>Оформите карту «Северяночка»</h3>
            <p>И получайте бонусы при покупке в магазинах и на сайте</p>
          </div>
          <div className="yama">
            <img className=' img-fluid' src="./img/savat.png" alt="" />
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}
