import { motion } from "framer-motion";
import { SceneKey, sceneDefinitions } from "@/app/lib/sceneConfigs";

type SceneBackgroundProps = {
  activeScene: SceneKey;
};

export const SceneBackground = ({ activeScene }: SceneBackgroundProps) => {
  const scene = sceneDefinitions[activeScene];

  return (
    <motion.div
      key={activeScene}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${scene.image})` }}
      />
      <div
        className={`absolute inset-0 bg-gradient-to-br ${scene.gradient}`}
      />
      <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
        <p className="text-sm uppercase tracking-[0.4em] text-white/70">
          Scene
        </p>
        <h2 className="text-3xl font-semibold">{scene.title}</h2>
        <p className="mt-2 max-w-xl text-lg text-white/80">
          {scene.description}
        </p>
      </div>
    </motion.div>
  );
};
