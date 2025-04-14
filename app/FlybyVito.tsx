import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const FlybyVito = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const randomDelay = () => Math.random() * 30000 + 10000; // 10–40 Sekunden

    const triggerFlyby = () => {
      setShow(true);
      setTimeout(() => setShow(false), 6000); // nach 6 Sekunden wieder ausblenden
    };

    const scheduleFlyby = () => {
      triggerFlyby();
      const next = setTimeout(scheduleFlyby, randomDelay());
      return () => clearTimeout(next);
    };

    const cleanup = scheduleFlyby();
    return () => cleanup();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed bottom-[20%] right-[-200px] z-50"
          initial={{ x: 0, y: 0 }}
          animate={{ x: '-120vw', y: -40 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 6, ease: "easeInOut" }}
        >
          <Image
            src="/vito-icon.png"
            alt="Vito Flyby"
            width={128}
            height={64}
            className="drop-shadow-xl scale-x-[1]"
            priority
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FlybyVito;
