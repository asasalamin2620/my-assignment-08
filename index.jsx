import React from "react";

const StatsSection = () => {
  const stats = [
    {
      title: "Total Downloads",
      value: "29.6M",
      change: "21% More Than Last Month",
    },
    {
      title: "Total Reviews",
      value: "906K",
      change: "46% More Than Last Month",
    },
    {
      title: "Active Apps",
      value: "132+",
      change: "31 More Will Launch",
    },
  ];

  return (
    <div className="bg-gradient-to-r from-purple-700 to-purple-500 text-white py-20">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Trusted By Millions, Built For You
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {stats.map((item, i) => (
            <div key={i}>
              <h3 className="text-sm uppercase tracking-wide mb-2 text-purple-200">
                {item.title}
              </h3>
              <p className="text-5xl font-extrabold">{item.value}</p>
              <p className="text-sm text-purple-200 mt-2">{item.change}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
