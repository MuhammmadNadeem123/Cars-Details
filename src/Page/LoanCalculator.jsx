import React, { useState } from "react";

const LoanCalculator = () => {
  const [loanAmount, setLoanAmount] = useState(10000);
  const [interestRate, setInterestRate] = useState(10);
  const [tenure, setTenure] = useState(4);

  // Dummy values (replace with real EMI formula if needed)
  const downPayment = 50000;
  const emiAmount = 1000;
  const carPrice = "Nu.28,18,890";

  return (
   <div className="bg-white py-4">
     <div className="w-full container mx-auto shadow-lg">
      {/* Top sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 p-6">
        {/* Loan Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            LOAN AMOUNT (NU)
          </label>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-800 font-semibold">₹{loanAmount}</span>
          </div>
          <input
            type="range"
            min="10000"
            max="1000000"
            step="1000"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full accent-red-500"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>from ₹10K</span>
            <span>to ₹1M</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            INTEREST RATE (%) P.A
          </label>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-800 font-semibold">%{interestRate}</span>
          </div>
          <input
            type="range"
            min="7"
            max="14"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full accent-red-500"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>from 7%</span>
            <span>to 13.99%</span>
          </div>
        </div>

        {/* Tenure */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            TENURE (YEARS)
          </label>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-800 font-semibold">Years {tenure}</span>
          </div>
          <input
            type="range"
            min="1"
            max="8"
            step="1"
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full accent-red-500"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>from 1 year</span>
            <span>to 8 years</span>
          </div>
        </div>
      </div>

      {/* Bottom Results */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center items-center border-t pt-6 px-2">
        <div>
          <h3 className="text-gray-500 text-sm">LOAN AMOUNT</h3>
          <p className="text-2xl font-bold">{loanAmount}NU</p>
        </div>
        <div>
          <h3 className="text-gray-500 text-sm">DOWN PAYMENT</h3>
          <p className="text-2xl font-bold">{downPayment}NU</p>
        </div>
        <div>
          <h3 className="text-gray-500 text-sm">EMI AMOUNT</h3>
          <p className="text-2xl font-bold">{emiAmount}NU</p>
        </div>
      </div>

      {/* Car Price */}
      <div className="text-center mt-8 p-4">
        <span className="text-lg font-semibold text-red-600">CAR PRICE</span>
        <p className="text-2xl font-bold mt-1">{carPrice}</p>
      </div>
    </div>
   </div>
  );
};

export default LoanCalculator;
