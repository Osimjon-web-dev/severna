import React from 'react'

export default function Navbar() {
  return (
 <div className="navbar">
  <div className="container d-flex flex-lg-row flex-column text-lg-start text-center">
<div className="navlogo "> <img src="./img/logo.png" alt="" /></div>
<div className=' d-flex gap-3  d-flex flex-lg-row flex-column  text-lg-start text-center'>  
  <button className=' d-flex border-0 success '>
     <img src="./img/bar.png" alt="" />
     <p className=' mt-2 '>Каталог</p>
  </button>
  <input className='inpu'  placeholder='Найти товар '  type="text" />
</div>
<div className="images  d-flex flex-lg-row flex-column">
  <img src="./img/heart.png" alt="" />
  <img src="./img/zakaz.png" alt="" />
  <img src="./img/korzina.png" alt="" />
</div>
<button className='aleks border-0 '>
  <img src="./img/aleks.png" alt="" />
  <p>Алексей</p>
  <img src="./img/Button.png" alt="" />

</button>
  </div>
 </div>
  )
}
