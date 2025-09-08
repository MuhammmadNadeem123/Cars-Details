import React, { useMemo, useState } from "react";
import Skyline from "../Page/Skyline";

const carColors = [
  { key: "white", label: "White", hex: "#ffffff" },
  { key: "silver", label: "Silver", hex: "#cfd3d6" },
  { key: "lime", label: "Lime", hex: "#7ad000" },
  { key: "black", label: "Black", hex: "#111111" },
  { key: "pearl", label: "Pearl", hex: "#f6f6f6" },
  
];

const carImages = {
  white: "image-1.png",
  silver: "image-18.png",
  lime: "image-19.png",
  black: "image-20.png",
  pearl: "image-18.png",
  
};

export default function Hero() {
  const [active, setActive] = useState(2); // default lime
  const color = carColors[active];
  const img = useMemo(() => carImages[color.key], [color.key]);

  return (
    <section className=" bg-white">
      <div className="relative overflow-hidden bg-[url('/hero-bg.jpg')] container mx-auto">
        <div className="flex flex-col justify-center items-center py-12">
        {/* Fixed-size container */}
        <div className="w-[450px] h-[300px] md:w-[650px] md:h-[400px] lg:w-[750px] lg:h-[500px] flex justify-center items-center overflow-hidden p-4">
           <img
            src={img}
            alt={color.label}
            className="h-full object-contain"
          />
        </div>

        {/* Carousel dots */}
        <div className="flex justify-center gap-4">
          {carColors.map((c, i) => (
            <button
              key={c.key}
              onClick={() => setActive(i)}
              className={`h-3.5 w-3.5 rounded-full border-2 ${
                i === active
                  ? "bg-black border-black"
                  : "bg-white border-neutral-400"
              }`}
            />
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
