"use client"

import { motion } from "framer-motion";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";

const CardFan = ({ services }: { services: { number: string; image: string; title: string; description: string; }[] }) => {
  const isMobile = useMediaQuery({ maxWidth: 768 });

  return (
    <div className="w-full flex justify-center items-center overflow-x-auto px-4 py-10">
      <div className={`flex ${isMobile ? "flex-col items-center gap-6" : "gap-[-80px]"} relative`}>
        {services.map((service, index) => {
          const angle = (index - services.length / 2) * 6;

          return (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative cursor-pointer ${
                isMobile ? "" : "hover:scale-110 hover:z-10"
              } transition-transform duration-300`}
              style={
                isMobile
                  ? {}
                  : {
                      transform: `rotate(${angle}deg)`,
                    }
              }
            >
              <div className="w-60 h-80 bg-white rounded-xl shadow-xl overflow-hidden relative">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center text-white p-4 text-sm text-center">
                  <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default CardFan;
