import React from "react";

export default function Stat() {
  return (
    <div className="stat">
      <div className="container d-flex justify-content-between mt-5">
        <h3>Статьи</h3>
        <div className=" d-flex gap-3 mb-5 align-items-center">
          <p>Все акции </p>
          <img src="./img/right.png" alt="" />
        </div>
      </div>
      <div className="container d-flex flex-lg-row flex-column justify-content-around">
        <div className="stat-card mt-4">
          <img className=" img-fluid" src="./img/nurse.png" alt="" />
          <span>05.03.2021</span>
          <h5 className="mt-3">Режим использования масок и перчаток на территории магазинов</h5>
          <p>
            Подробная информация о режимах использования масок и перчаток на
            территории магазинов "ЛЕНТА". Информация обновляется каждый будний
            день.
          </p>
          <button className="butbut w-75 py-2">Подробнее</button>
        </div>
          <div className="stat-card mt-4">
          <img className=" img-fluid" src="./img/nurse.png" alt="" />
          <span>05.03.2021</span>
          <h5 className="mt-3">Режим использования масок и перчаток на территории магазинов</h5>
          <p>
            Подробная информация о режимах использования масок и перчаток на
            территории магазинов "ЛЕНТА". Информация обновляется каждый будний
            день.
          </p>
          <button className="butbut w-75 py-2">Подробнее</button>
        </div>
          <div className="stat-card mt-4">
          <img className=" img-fluid" src="./img/nurse.png" alt="" />
          <span>05.03.2021</span>
          <h5 className="mt-3">Режим использования масок и перчаток на территории магазинов</h5>
          <p>
            Подробная информация о режимах использования масок и перчаток на
            территории магазинов "ЛЕНТА". Информация обновляется каждый будний
            день.
          </p>
          <button className="butbut w-75 py-2">Подробнее</button>
        </div>
      </div>
    </div>
  );
}
