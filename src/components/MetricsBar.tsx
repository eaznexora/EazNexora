"use client";

import { motion, Variants } from "framer-motion";

export default function MetricsBar() {
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1], // Custom out-quint ease for premium feel
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const metrics = [
    {
      id: "projects",
      number: "50+",
      label: "Projects Completed",
      iconUrl: "/projects-completed-icon.png",
    },
    {
      id: "clients",
      number: "35+",
      label: "Happy Clients",
      iconUrl: "/happy-clients-icon.png",
    },
    {
      id: "satisfaction",
      number: "98%",
      label: "Client Satisfaction",
      iconUrl: "/client-satisfied-icon.png",
    },
  ];

  return (
    <div className="w-full flex justify-center select-none">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full bg-white border border-gray-100 rounded-[2rem] md:rounded-full py-4 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-0 shadow-[0_12px_20px_-8px_rgba(0,0,0,0.22)] hover:shadow-[0_20px_28px_-8px_rgba(0,0,0,0.28)] transition-all duration-300 ease-in-out"
      >
        {metrics.map((metric, index) => {
          return (
            <div
              key={metric.id}
              className={`flex-1 flex flex-col md:flex-row items-center justify-center w-full py-5 md:py-0 ${
                index < metrics.length - 1
                  ? "border-b border-gray-100 md:border-b-0 md:border-r md:border-gray-200"
                  : ""
              }`}
            >
              <motion.div
                variants={itemVariants}
                className="flex items-center gap-4 text-left flex-row w-[250px] md:w-auto"
              >
                {/* Custom PNG Icon replaces the Lucide gradient circle wrapper completely */}
                <div className="w-14 h-14 flex-shrink-0 flex items-center justify-center">
                  <img
                    src={metric.iconUrl}
                    alt={metric.label}
                    className="w-full h-full object-contain"
                  />
                </div>
                
                {/* Content */}
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-[#111111] tracking-tight leading-none mb-1">
                    {metric.number}
                  </span>
                  <span className="text-sm font-medium text-gray-600">
                    {metric.label}
                  </span>
                </div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
