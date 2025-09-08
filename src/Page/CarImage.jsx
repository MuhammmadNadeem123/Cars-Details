import React, { useState } from "react";
import carData from "../Api/carData.json";

export default function CarImage() {
  const [active, setActive] = useState(carData[0].name);
  const activeTab = carData.find((t) => t.name === active) || carData[0];

  return (
    <section className="relative bg-white py-6 sm:py-12">
      <div className="container mx-auto relative">
        
        <div className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px] overflow-hidden">
          <div className="w-[400px] h-[330px] md:w-[650px] md:h-[400px] lg:w-full lg:h-full object-cover flex justify-center items-center overflow-hidden">
            <img
            src={activeTab.image}
            alt={activeTab.title}
            className="w-full h-full object-cover"
          />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />

       
          <div className="absolute top-8 left-6 sm:left-12 text-white max-w-lg">
            <h2 className="text-2xl sm:text-4xl font-bold uppercase">
              {activeTab.title}
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-lg leading-relaxed">
              {activeTab.description}
            </p>
          </div>

          
          <div className="absolute md:right-2 sm:right-6 md:top-1/2 -translate-y-1/2 flex flex-wrap justify-center  md:flex-col gap-4">
            {carData.map((tab) => (
              <button
                key={tab.name}
                onClick={() => setActive(tab.name)}
                className={`px-4 py-2 rounded-md font-medium transition-all lg:w-[230px] md:w-[150px] w-[80px] ${
                  active === tab.name
                    ? "bg-red-600 text-white"
                    : "bg-white/80 text-black hover:bg-red-500 hover:text-white"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

       
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {activeTab.features.map((f, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center bg-gray-100 p-3 rounded-lg shadow hover:shadow-lg transition"
            >
              <img
                src={f.img}
                alt={f.text}
                className="w-full h-28 sm:h-32 object-contain rounded-md"
              />
              <p className="mt-2 text-xs sm:text-sm font-medium">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
