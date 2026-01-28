import { motion } from "framer-motion";
import logoPng from "@/assets/img/zlaqa-logo.png";

const ZlaqaLogo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Glow effect behind logo */}
      <motion.div
        className="absolute w-32 h-32 rounded-full bg-primary/10 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Main Logo Image */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <img 
          src={logoPng} 
          alt="ZLAQA Logo" 
          className="h-24 md:h-28 w-auto object-contain"
        />
      </motion.div>
    </div>
  );
};

export default ZlaqaLogo;
