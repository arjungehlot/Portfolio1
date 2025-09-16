// components/Hackathons.tsx
import React from "react";
import { hackathons } from "@/data";
import { Button } from "./ui/MovingBorders";
import Carousel from "./ui/Carousel";
import { motion } from "framer-motion";
import Image from "next/image";

interface Hackathon {
  id: string | number;
  title: string;
  desc: string;
  date: string;
  images: string[];
  technologies: string[];
  award?: string;
}

interface HackathonCardProps {
  hackathon: Hackathon;
  index: number;
}

const HackathonCard: React.FC<HackathonCardProps> = ({ hackathon, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={`relative flex ${
        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
      } flex-col items-center justify-center gap-8 md:gap-0`}
    >
      {/* Timeline dot and connector */}
      <div className="absolute left-1/2 transform -translate-x-1/2 z-10 hidden md:flex items-center justify-center">
        <div
          className={`absolute h-1 w-10 bg-purple-500 ${
            index % 2 === 0 ? "right-full" : "left-full"
          }`}
        ></div>

        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15 + 0.3 }}
          className="w-6 h-6 rounded-full bg-purple-500 border-4 border-purple-900 shadow-lg shadow-purple-500/50"
        ></motion.div>
      </div>

      {/* Date for mobile */}
      <div className="md:hidden w-full text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15 }}
          className="inline-block px-4 py-2 rounded-full bg-purple-900/50 text-purple-100 text-sm font-medium"
        >
          {hackathon.date}
        </motion.div>
      </div>

      {/* Hackathon card */}
      <div
        className={`w-full max-w-md ${
          index % 2 === 0 ? "md:mr-auto md:pr-10" : "md:ml-auto md:pl-10"
        }`}
      >
        <Button
          duration={Math.floor(Math.random() * 10000) + 10000}
          borderRadius="1.75rem"
          style={{
            background: "rgb(4,7,29)",
            backgroundColor:
              "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
            borderRadius: `calc(1.75rem* 0.96)`,
          }}
          className="flex-1 text-black dark:text-white border-neutral-200 dark:border-slate-800 h-full hover:shadow-lg hover:shadow-purple-500/10 transition-shadow"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 + 0.1 }}
            className="p-5 h-full flex flex-col"
          >
            <div className="mb-4 rounded-xl overflow-hidden h-48 relative">
            {hackathon.images.length > 1 ? (
  <Carousel autoPlay interval={3000}>
    {hackathon.images.map((img, imgIndex) => (
      <div
        key={imgIndex}
        className="relative w-full h-48 rounded-xl overflow-hidden"
      >
        <Image
          src={img}
          alt={`${hackathon.title} - Image ${imgIndex + 1}`}
          fill
          className="object-contain"
          priority
        />
      </div>
    ))}
  </Carousel>
) : (
  <div className="relative w-full h-48 rounded-xl overflow-hidden">
    <Image
      src={hackathon.images[0]}
      alt={`${hackathon.title} - Image 1`}
      fill
      className="object-cover"
      priority
    />
  </div>
)}

              

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <p className="text-white text-sm font-medium">
                  {hackathon.date}
                </p>
              </div>
            </div>

            <div className="flex-grow">
              <h1 className="text-start text-xl font-bold">
                {hackathon.title}
              </h1>
              <p className="text-start text-white-100 mt-3 opacity-90">
                {hackathon.desc}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {hackathon.technologies.map((tech, techIndex) => (
                  <motion.span
                    key={techIndex}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.15 + techIndex * 0.05 + 0.2,
                    }}
                    className="px-3 py-1 rounded-full text-xs bg-purple-900/50 text-purple-100 hover:bg-purple-800/70 transition-colors"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>

              {hackathon.award && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.3 }}
                  className="mt-4 p-3 bg-purple-500/10 rounded-lg border border-purple-500/30 hover:bg-purple-500/15 transition-colors"
                >
                  <p className="text-purple-300 font-semibold flex items-center gap-2">
                    <span className="text-lg">🏆</span>
                    <span>{hackathon.award}</span>
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </Button>
      </div>
    </motion.div>
  );
};

const Hackathons = () => {
  return (
    <div className="py-20 w-full" id="hackathons">
      <h1 className="heading">
        My <span className="text-purple">Hackathons</span>
      </h1>
      <div className="relative mt-12">
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute left-1/2 w-1 bg-gradient-to-b from-purple-500 to-purple-300 shadow-[0_0_15px_2px_rgba(168,85,247,0.6)] transform -translate-x-1/2 hidden md:block"
        ></motion.div>

        <div className="space-y-20 md:space-y-28">
          {hackathons.map((hackathon, index) => (
            <HackathonCard
              key={hackathon.id}
              hackathon={hackathon}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hackathons;
