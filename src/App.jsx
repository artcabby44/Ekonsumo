import React, { useState } from "react";
import {
  Zap,
  Clock3,
  PhilippinePeso,
  CalendarDays,
  Lightbulb,
  X,
} from "lucide-react";

export default function App() {
  const [wattage, setWattage] = useState("");
  const [hours, setHours] = useState("");
  const [price, setPrice] = useState("");

  const [showResults, setShowResults] = useState(false);

  // COMPUTATIONS
  const watts = parseFloat(wattage) || 0;
  const hrs = parseFloat(hours) || 0;
  const kwhPrice = parseFloat(price) || 0;

  const kwh = watts / 1000;

  const energyPerDay = kwh * hrs;
  const energyPerMonth = energyPerDay * 30;

  const billPerHour = kwh * kwhPrice;
  const billPerDay = energyPerDay * kwhPrice;
  const billPerWeek = billPerDay * 7;
  const billPerMonth = energyPerMonth * kwhPrice;

  const results = [
    {
      title: "Energy per Day",
      value: `${energyPerDay.toFixed(2)} kWh`,
      icon: <Zap size={24} />,
    },
    {
      title: "Energy per Month",
      value: `${energyPerMonth.toFixed(2)} kWh`,
      icon: <Zap size={24} />,
    },
    {
      title: "Bill per Hour",
      value: `₱${billPerHour.toFixed(2)}`,
      icon: <Clock3 size={24} />,
    },
    {
      title: "Bill per Day",
      value: `₱${billPerDay.toFixed(2)}`,
      icon: <CalendarDays size={24} />,
    },
    {
      title: "Bill per Week",
      value: `₱${billPerWeek.toFixed(2)}`,
      icon: <CalendarDays size={24} />,
    },
    {
      title: "Bill per Month",
      value: `₱${billPerMonth.toFixed(2)}`,
      icon: <PhilippinePeso size={24} />,
    },
  ];

  const handleCompute = () => {
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F1EB] px-4 py-6">
      <div className="w-full max-w-7xl mx-auto">

        {/* HERO */}
        <div className="mb-10 md:mb-14 pt-4">
          <p className="text-[#C8943D] text-2xl md:text-3xl mb-2">
        
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-zinc-900 mb-5">
            Electric
            <br />
            Consumption Calculator
          </h1>

          <p className="text-zinc-500 text-base md:text-xl leading-relaxed max-w-2xl">
            Calculate your energy usage and estimate your electric bill
            instantly.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="grid xl:grid-cols-2 gap-6 lg:gap-8">

          {/* LEFT SIDE */}
          <div className="space-y-6">

            {/* INPUT CARD */}
            <div className="bg-white rounded-[32px] md:rounded-[40px] p-6 md:p-8 shadow-sm">
              <h2 className="text-2xl md:text-3xl font-bold text-[#C8943D] mb-8">
                Enter Appliance Details
              </h2>

              <div className="space-y-6">

                {/* WATTAGE */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#F8F3ED] flex items-center justify-center text-[#C8943D]">
                      <Zap size={28} />
                    </div>

                    <p className="text-lg md:text-xl font-medium">
                      Wattage (W)
                    </p>
                  </div>

                  <input
                    type="number"
                    placeholder=" "
                    value={wattage}
                    onChange={(e) => setWattage(e.target.value)}
                    className="w-full sm:w-40 h-14 rounded-2xl border border-zinc-200 px-4 text-lg bg-[#FCFAF8] outline-none focus:ring-2 focus:ring-[#E7D0A8]"
                  />
                </div>

                {/* HOURS */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#F8F3ED] flex items-center justify-center text-[#C8943D]">
                      <Clock3 size={28} />
                    </div>

                    <p className="text-lg md:text-xl font-medium">
                      Hours per day
                    </p>
                  </div>

                  <input
                    type="number"
                    placeholder=" "
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    className="w-full sm:w-40 h-14 rounded-2xl border border-zinc-200 px-4 text-lg bg-[#FCFAF8] outline-none focus:ring-2 focus:ring-[#E7D0A8]"
                  />
                </div>

                {/* PRICE */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#F8F3ED] flex items-center justify-center text-[#C8943D]">
                      <PhilippinePeso size={28} />
                    </div>

                    <p className="text-lg md:text-xl font-medium">
                      Electricity Rate (₱/kWh)
                    </p>
                  </div>

                  <input
                    type="number"
                    placeholder=" "
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full sm:w-40 h-14 rounded-2xl border border-zinc-200 px-4 text-lg bg-[#FCFAF8] outline-none focus:ring-2 focus:ring-[#E7D0A8]"
                  />
                </div>

                {/* COMPUTE BUTTON */}
                <button
                  onClick={handleCompute}
                  className="w-full bg-[#C8943D] text-white py-4 rounded-2xl text-lg font-semibold hover:opacity-90 transition duration-300"
                >
                  Compute Consumption
                </button>

              </div>
            </div>

            {/* HOW IT WORKS */}
            <div className="bg-white rounded-[32px] md:rounded-[40px] p-6 md:p-8 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6">

                <h2 className="text-2xl md:text-3xl font-bold text-[#C8943D]">
                  How the calculation works
                </h2>

                <div className="w-20 h-20 rounded-full bg-[#F8F3ED] flex items-center justify-center text-[#C8943D]">
                  <Lightbulb size={36} />
                </div>
              </div>

              <div className="space-y-4 text-zinc-700 text-base md:text-lg leading-relaxed">

                <p>1. Convert watts into kilowatts:</p>

                <div className="bg-[#FCFAF8] rounded-2xl p-4 font-mono">
                  kW = Watts ÷ 1000
                </div>

                <p>2. Compute daily energy usage:</p>

                <div className="bg-[#FCFAF8] rounded-2xl p-4 font-mono">
                  Daily kWh = kW × Hours Used
                </div>

                <p>3. Estimate monthly usage:</p>

                <div className="bg-[#FCFAF8] rounded-2xl p-4 font-mono">
                  Monthly kWh = Daily kWh × 30
                </div>

                <p>4. Calculate electric bill:</p>

                <div className="bg-[#FCFAF8] rounded-2xl p-4 font-mono">
                  Cost = kWh × Electricity Rate
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* RESPONSIVE POPUP RESULTS */}
        {showResults && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-3 sm:p-5">

            {/* MODAL */}
            <div
              className="
                bg-white
                w-full
                max-w-md
                sm:max-w-2xl
                lg:max-w-4xl
                max-h-[95vh]
                overflow-y-auto
                rounded-[32px]
                md:rounded-[40px]
                p-5
                sm:p-7
                md:p-10
                shadow-2xl
              "
            >

              {/* HEADER */}
              <div className="flex items-start justify-between gap-4 mb-8">

                <div>
                  <p className="text-[#C8943D] text-lg sm:text-xl mb-1">
                    Calculation Complete
                  </p>

                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight">
                    Results
                  </h2>
                </div>

                {/* CLOSE BUTTON */}
                <button
                  onClick={() => setShowResults(false)}
                  className="
                    min-w-[52px]
                    min-h-[52px]
                    rounded-2xl
                    bg-[#F8F3ED]
                    flex
                    items-center
                    justify-center
                    text-zinc-700
                    hover:bg-zinc-200
                    transition
                  "
                >
                  <X size={24} />
                </button>
              </div>

              {/* SUMMARY CARD */}
              <div className="bg-[#FCFAF8] border border-[#EEE5DA] rounded-[28px] p-5 sm:p-6 mb-8">

                <h3 className="text-xl sm:text-2xl font-bold text-[#C8943D] mb-5">
                  Input Summary
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                  <div>
                    <p className="text-zinc-500 text-sm mb-1">
                      Wattage
                    </p>

                    <h4 className="text-2xl font-black text-zinc-900">
                      {watts}W
                    </h4>
                  </div>

                  <div>
                    <p className="text-zinc-500 text-sm mb-1">
                      Hours Used
                    </p>

                    <h4 className="text-2xl font-black text-zinc-900">
                      {hrs} hrs
                    </h4>
                  </div>

                  <div>
                    <p className="text-zinc-500 text-sm mb-1">
                      Electricity Rate
                    </p>

                    <h4 className="text-2xl font-black text-zinc-900">
                      ₱{kwhPrice}
                    </h4>
                  </div>

                </div>
              </div>

              {/* RESULT GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">

                {results.map((item, index) => (
                  <div
                    key={index}
                    className="
                      border
                      border-[#EEE5DA]
                      rounded-[28px]
                      p-5
                      md:p-6
                      bg-[#FFFCF9]
                      hover:scale-[1.02]
                      transition
                      duration-300
                    "
                  >

                    {/* ICON */}
                    <div className="w-14 h-14 rounded-2xl bg-[#F8F3ED] flex items-center justify-center text-[#C8943D] mb-5">
                      {item.icon}
                    </div>

                    {/* LABEL */}
                    <p className="text-zinc-500 text-sm md:text-base leading-snug mb-3">
                      {item.title}
                    </p>

                    {/* VALUE */}
                    <h3 className="text-2xl md:text-3xl font-black text-zinc-900 break-words">
                      {item.value}
                    </h3>

                  </div>
                ))}
              </div>

              {/* FOOTER */}
              <div className="mt-8 pt-6 border-t border-zinc-200 text-center space-y-2">

                <p className="text-zinc-500 text-sm sm:text-base">
                  Estimated electricity consumption based on your input values.
                </p>

                <div className="flex items-center justify-center gap-2 text-sm sm:text-base flex-wrap">
                  <span className="text-zinc-400">
                    Developed by
                  </span>

                  <span className="font-semibold text-[#C8943D]">
                    Logicyard
                  </span>

                  <span className="text-zinc-400">
                    —
                  </span>

                  <span className="font-semibold text-zinc-700">
                    Dev James
                  </span>
                </div>

              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}