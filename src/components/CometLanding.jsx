import Hero from "../Page/Hero";
import Home from "../Page/Home";
import CarDetails from "../Page/CarDetails";
import CarShowcase from "../Page/CarShowcase";
import CarImage from "../Page/CarImage"
import LoanCalculator from "../Page/LoanCalculator";
import FaqSection from "../Page/FaqSection";



export default function CometLanding() {
  return (
    <div className="min-h-screen w-full bg-neutral-100">
      <Hero/>
      <Home/>
      <CarDetails/>
      <CarShowcase/>
      <CarImage/>
      <LoanCalculator/>
      <FaqSection/> 
    </div>
  );
}
