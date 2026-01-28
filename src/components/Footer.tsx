import { motion } from "framer-motion";
import ZlaqaLogo from "./ZlaqaLogo";

const Footer = () => {
  return (
    <motion.footer
      className="relative mt-24 pb-12 flex justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1.2 }}
    >
      <ZlaqaLogo className="scale-75 opacity-80 hover:opacity-100 transition-opacity" />
    </motion.footer>
  );
};

export default Footer;
