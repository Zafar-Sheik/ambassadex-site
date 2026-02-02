"use client";

import { useState, useEffect } from "react";
import { Building2, UserCheck, Calendar, ShieldCheck } from "lucide-react";

const stats = [
  {
    icon: <Building2 size={32} />,
    value: "100+",
    label: "Healthcare Employers",
  },
  {
    icon: <UserCheck size={32} />,
    value: "5000+",
    label: "Verified Professionals",
  },
  { icon: <Calendar size={32} />, value: "24/7", label: "Roster Management" },
  { icon: <ShieldCheck size={32} />, value: "100%", label: "Verified Users" },
];

export default function Stats() {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const increment = stats.map((stat) => {
      const num = parseInt(stat.value.replace("+", "").replace("%", ""));
      return num / steps;
    });

    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCounts((prev) =>
        prev.map((count, i) => {
          const target =
            stats[i].value.includes("+") || stats[i].value.includes("%")
              ? parseInt(stats[i].value.replace("+", "").replace("%", ""))
              : 100;
          return Math.min(count + increment[i], target);
        }),
      );

      if (step >= steps) {
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section-padding py-12 md:py-20 bg-gradient-to-r from-[#111111] to-gray-800 text-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Trusted by Healthcare Organizations
        </h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto">
          Serving regulated healthcare environments across South Africa
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="flex justify-center mb-4">
              <div className="text-[#59a52c]">{stat.icon}</div>
            </div>
            <div className="text-3xl md:text-4xl font-bold mb-2">
              {stat.value.includes("+") || stat.value.includes("%")
                ? `${Math.round(counts[index])}${stat.value.slice(-1)}`
                : Math.round(counts[index])}
            </div>
            <div className="text-gray-300">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
