import React, { useEffect, useState } from "react";

const colorMap = {
  emerald: {
    light: "bg-emerald-100",
    text: "text-emerald-600",
    bar: "bg-emerald-500",
  },
  green: {
    light: "bg-green-100",
    text: "text-green-600",
    bar: "bg-green-500",
  },
};

const PlantsCare = ({ tip }) => {
  const { title, description, optimizationRate, color, icon } = tip;
  const [progress, setProgress] = useState(0);

  const c = colorMap[color] || colorMap.emerald;

  // Animate on mount
  useEffect(() => {
    setTimeout(() => {
      setProgress(optimizationRate);
    }, 200);
  }, [optimizationRate]);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 max-w-sm w-full">

      {/* Icon */}
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center ${c.light} ${c.text} text-2xl mb-4`}
      >
        {icon}
      </div>

      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-900 mb-2">
        {title}
      </h2>

      {/* Description */}
      <p className="text-sm text-gray-500 mb-6">
        {description}
      </p>

      {/* Optimization Rate */}
      <div className="flex justify-between text-sm text-gray-400 mb-2">
        <span>OPTIMIZATION RATE</span>
        <span className={`${c.text} font-semibold`}>
          {optimizationRate}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${c.bar} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default PlantsCare;
