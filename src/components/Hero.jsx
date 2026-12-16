import image from "../assets/profile-img.jpg";
import { motion } from "framer-motion";
import ResumeBtn from "./ResumeBtn";
import { about, profile } from "../data/portfolio";

const Hero = () => {
  return (
    <div
      id="home"
      className="px-4 mt-10 flex min-h-screen w-full items-center justify-center py-28 md:px-32 md:mt-10"
    >
      <div className="flex flex-col items-center justify-center gap-10 text-white">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img
            src={image}
            alt={profile.name}
            className="aspect-square w-[200px] rounded-full object-cover object-top shadow-xl shadow-indigo-900 transition-all duration-300 hover:-translate-y-5 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-600 md:w-[300px]"
          />
        </motion.div>
        <motion.div
          className="flex max-w-[600px] flex-col items-center justify-center gap-3 text-center"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-3xl font-light text-transparent md:pb-3 md:text-5xl">
            {profile.name}
          </h1>
          <h2 className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-2xl text-transparent md:pb-3 md:text-3xl">
            {profile.title}
          </h2>
          <p className="text-pretty text-base text-gray-300 md:text-lg">
            {profile.tagline}
          </p>
          <p className="text-pretty text-sm text-gray-400 md:text-base">
            {about[0]}
          </p>
          <ResumeBtn />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
