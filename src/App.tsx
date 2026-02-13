import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function ValentinePage() {
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [showMessage, setShowMessage] = useState(false);
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>(
    [],
  );

  function moveNoButton() {
    const x = Math.random() * 160 - 80;
    const y = Math.random() * 160 - 80;
    setNoPos({ x, y });
  }

  function fireConfetti() {
    confetti({
      particleCount: 160,
      spread: 90,
      origin: { y: 0.6 },
    });
  }

  function heartBurst(e: React.MouseEvent | React.TouchEvent) {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const id = Date.now();
    setBursts((b) => [...b, { id, x, y }]);

    setTimeout(() => {
      setBursts((b) => b.filter((i) => i.id !== id));
    }, 900);
  }

  function onYes(e: any) {
    heartBurst(e);
    fireConfetti();
    setAccepted(true);
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-200 via-rose-200 to-red-200 p-4">
      {/* Floating Hearts Background */}
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-400 text-xl select-none"
          initial={{ y: "110%", x: `${Math.random() * 100}%`, opacity: 0 }}
          animate={{ y: "-10%", opacity: 0.7 }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Heart Burst Effects */}
      {bursts.map((b) => (
        <div
          key={b.id}
          className="fixed pointer-events-none"
          style={{ left: b.x, top: b.y }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ x: 0, y: 0, scale: 0 }}
              animate={{
                x: Math.cos((i / 8) * Math.PI * 2) * 60,
                y: Math.sin((i / 8) * Math.PI * 2) * 60,
                scale: 1,
                opacity: 0,
              }}
              transition={{ duration: 0.8 }}
              className="absolute text-pink-500"
            >
              💖
            </motion.div>
          ))}
        </div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white w-full max-w-md rounded-2xl shadow-xl text-center p-6 sm:p-8 space-y-6 relative z-10"
      >
        {!accepted ? (
          <>
            <h1 className="text-xl sm:text-2xl font-bold">
              ❤️ Valentine’s Day ❤️
            </h1>

            <p className="text-base sm:text-lg">
              I have something special to ask you…
            </p>

            <p className="text-lg sm:text-xl font-semibold">
              Will you go on a date with me?
            </p>

            <div className="flex gap-3 justify-center pt-4 relative">
              <button
                onClick={onYes}
                onTouchStart={heartBurst}
                className="rounded-2xl px-6 py-2 text-base sm:text-lg bg-pink-500 text-white hover:bg-pink-600 active:scale-95 transition"
              >
                Yes 💖
              </button>

              <motion.div
                animate={{ x: noPos.x, y: noPos.y }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <button
                  className="rounded-2xl px-6 py-2 text-base sm:text-lg bg-gray-200 hover:bg-gray-300"
                  onMouseEnter={moveNoButton}
                  onClick={moveNoButton}
                  onTouchStart={moveNoButton}
                >
                  No 🙈
                </button>
              </motion.div>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-xl sm:text-2xl font-bold">She said YES 🎉</h2>

            <p className="text-base sm:text-lg">Best decision ever ❤️</p>

            {/* Swipe / Tap Reveal Message */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 120 }}
              onDragEnd={() => setShowMessage(true)}
              onClick={() => setShowMessage(true)}
              className="mt-4 cursor-pointer bg-pink-100 rounded-xl p-4"
            >
              👉 Swipe or tap to reveal message
            </motion.div>

            {showMessage && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm sm:text-base mt-3"
              >
                I promise good food, great laughs, and one unforgettable evening
                with you 💕
              </motion.div>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
}
