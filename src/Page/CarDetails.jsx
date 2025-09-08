import React from 'react';
import { GrBundle, GrBasket, GrBar } from "react-icons/gr";



const carStats = [
  { icon: 'GrBundle', label: '42 HP' },
  { icon: 'GrBasket', label: '230 KM' },
  { icon: 'GrBar', label: '04' }, 
];

const CarDetails = () => {
  
  const icons = {
    GrBundle: GrBundle,
    GrBasket: GrBasket,
    GrBar: GrBar
  };

  return (
    <section className='bg-white'>
        <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-6 text-center justify-center items-center">
        {carStats.map((stat, index) => {
          const Icon = icons[stat.icon]; 
          return (
            <div key={index} className="flex flex-col items-center">
              {Icon && <Icon className="text-4xl text-red-600 mb-2" />}
              <div className="text-lg font-semibold">{stat.label}</div>
            </div>
          );
        })}
      </div>
    </div>
    </section>
  );
};

export default CarDetails;
