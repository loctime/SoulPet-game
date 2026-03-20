import { useEffect } from "react";
import { usePetStore } from "./store/petStore.js";
import { useHistoryStore } from "./store/historyStore.js";
import { useUIStore } from "./store/uiStore.js";
import CreationScreen from "./screens/Creation/index.jsx";
import PetScreen from "./screens/Pet/index.jsx";
import EvolutionScreen from "./screens/Evolution/index.jsx";
import Aurora from "./components/Aurora.jsx";

export default function App() {
  const { pet, loadPet } = usePetStore();
  const { loadHistory } = useHistoryStore();
  const { screen, setScreen, showStats } = useUIStore();

  useEffect(() => {
    async function init() {
      await loadHistory();
      const saved = await loadPet();
      if (saved) setScreen("pet");
      else setScreen("creation");
    }
    init();
  }, []);

  return (
    <div className="app">
      <Aurora color={pet?.zodiacColor} />
      {screen === "loading" && <div className="loading">SOULPET</div>}
      {screen === "creation" && <CreationScreen />}
      {screen === "pet" && pet && (
        <>
          <PetScreen />
          {showStats && <EvolutionScreen />}
        </>
      )}
    </div>
  );
}
