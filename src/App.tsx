import { useState } from "react";
import bgCityDay from "./assets/background-city-day.png";
import bgCityNight from "./assets/background-city-night.png";
import { Button } from "@/components/ui/button";

function App() {
  const [currentBg, setCurrentBg] = useState("city-day");
  function getBgToDisplay() {
    switch (currentBg) {
      case "city-day":
        return bgCityDay;
      case "city-night":
        return bgCityNight;
      default:
        return bgCityDay;
    }
  }

  function handleChangeBgToDisplay() {
    if (currentBg === "city-day") {
      setCurrentBg("city-night");
      return;
    }
    if (currentBg === "city-night") {
      setCurrentBg("city-day");
      return;
    }
  }
  return (
    <div className="flex items-center justify-center h-screen p-4">
      <div
        style={{ backgroundImage: `url(${getBgToDisplay()})` }}
        className="flex items-center justify-center w-1/3 h-full bg-cover bg-no-repeat bg-position-[center_bottom] rounded-xl"
      >
        <Button
          className="cursor-pointer rounded-md"
          onClick={() => handleChangeBgToDisplay()}
        >
          Trocar o fundo
        </Button>
      </div>
    </div>
  );
}

export default App;
