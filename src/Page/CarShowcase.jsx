import React, { useState } from "react";
import cars from "../Api/cars.json";

export default function CarShowcase() {
  const [car, setCar] = useState(cars[0]);

  return (
    <section className="bg-white px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 items-center container mx-auto">
        <div className="flex flex-col justify-center items-center md:gap-10">
          {cars.map((c) => (
            <button
              key={c.id}
              onClick={() => setCar(c)}
              className={`py-2 px-16 lg:w-[250px] md:w-[150px]  text-center rounded-md font-medium transition hover:bg-red-600 hover:text-white 
                ${car.id === c.id
                  ? "bg-red-600 text-black"
                  : " text-black hover:bg-red-700"
                }`}
            >
              {c.name}
            </button>
          ))}
        </div>


        <div className="flex justify-center">
          <img
            src={car.img}
            alt={car.name}
            className="w-[80%] max-w-sm md:max-w-sm rounded-lg h-[80%] transition-all duration-500"
          />
        </div>


        <div className="lg:space-y-36 space-y-8">
  <div className="flex justify-around">
    <div>
      <div className="flex flex-col gap-14">
        <h2 className="text-xl font-bold items-center gap-2">
          Dimensions
          <span className="h-1 w-26 bg-red-600 flex rounded"></span>
        </h2>
        <span className="font-bold">
          {car.dimension}
        </span>
        <span className="font-semibold">Wheelbase (mm)</span>
        <span className="font-semibold">Wheel and tyre</span>
      </div>
    </div>

    <div className="flex flex-col gap-14">
      <h2 className="text-xl font-bold">Powertrain</h2>
      <p>{car.powertrain}</p>
      <p className="text-left pt-2">2,010</p>
      <span>145/70R12</span>
    </div>
  </div>

  <div>
    <button className="bg-red-600 text-white px-6 py-3 rounded-md shadow hover:bg-red-700 transition">
      Download Brochure
    </button>
  </div>
</div>

      </div>
    </section>
  );
}
