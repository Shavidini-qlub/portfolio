import { useEffect, useState } from 'react';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const ease = [0.76, 0, 0.24, 1];
const NAME = ['Shavidini', 'Dilunika', 'Ekanayake'];
const DURATION = 2600; // ms the splash stays before sliding away

/* Full-screen intro shown once when the site loads:
   name rises line by line, a counter runs to 100, then the panel slides up. */
export const Splash = ({ onFinish }) => {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      setShow(false);
      onFinish?.();
      return;
    }
    window.__lenis?.stop();
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    let id;
    const tick = now => {
      const p = Math.min((now - start) / (DURATION - 400), 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);

    const t = setTimeout(() => {
      setShow(false);
      onFinish?.();
    }, DURATION);
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(t);
    };
  }, [reduce]); // eslint-disable-line react-hooks/exhaustive-deps

  const release = () => {
    document.body.style.overflow = '';
    window.__lenis?.start();
  };

  return (
    <AnimatePresence onExitComplete={release}>
      {show && (
        <motion.div
          key="splash"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-black text-white font-Satoshi px-6 py-6"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 1, ease }}
          aria-label="Shavidini Dilunika Ekanayake"
        >
          <div className="flex justify-between text-sm md:text-base text-white/50">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Portfolio
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Developer &amp; Creator
            </motion.span>
          </div>

          <h1 className="text-[15vw] md:text-[11vw] leading-[0.92] tracking-[-0.04em] font-medium uppercase">
            {NAME.map((word, i) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.12, ease }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="flex justify-between items-end">
            <div className="h-px flex-1 mr-6 mb-3 bg-white/15 overflow-hidden">
              <motion.div
                className="h-full bg-white origin-left"
                style={{ scaleX: count / 100 }}
              />
            </div>
            <span className="text-5xl md:text-7xl font-medium tabular-nums leading-none">
              {count}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
