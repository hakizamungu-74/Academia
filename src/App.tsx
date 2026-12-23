import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Site from "./site/Site";
import Workspace from "./components/Workspace";

export default function App() {
  const [screen, setScreen] = useState<"site" | "app">("site");

  return (
    <div className="h-full w-full overflow-hidden bg-ink-950">
      <AnimatePresence mode="wait">
        {screen === "site" ? (
          <motion.div
            key="site"
            className="h-full overflow-y-auto scroll-thin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
          >
            <Site onLaunch={() => setScreen("app")} />
          </motion.div>
        ) : (
          <motion.div
            key="app"
            className="h-full"
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <Workspace onQuit={() => setScreen("site")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
