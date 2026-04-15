import React, { useState } from "react";
import { BRAND } from "./brand";
import { defaultTheme, Theme } from "./theme";
import { World } from "./types";
import TopBar from "./components/TopBar";
import BuildScreen from "./components/BuildScreen";
import PlayScreen from "./components/PlayScreen";
import TestScreen from "./components/TestScreen";
import CustomizeScreen from "./components/CustomizeScreen";

type Screen = "build" | "play" | "test" | "customize";

const createEmptyWorld = (): World => {
  const size = 10;
  const grid = Array.from({ length: size }, (_, y) =>
    Array.from({ length: size }, (_, x) => ({ x, y, type: null }))
  );
  return {
    id: "local-world",
    name: "My World",
    grid,
    rules: []
  };
};

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>("build");
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const [world, setWorld] = useState<World>(createEmptyWorld());

  return (
    <div
      style={{
        backgroundColor: theme.backgroundColor,
        color: theme.textColor,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column"
      }}
    >
      <TopBar brand={BRAND} screen={screen} onChangeScreen={setScreen} />

      <main style={{ flex: 1, padding: "8px" }}>
        {screen === "build" && (
          <BuildScreen world={world} setWorld={setWorld} theme={theme} />
        )}
        {screen === "play" && <PlayScreen world={world} theme={theme} />}
        {screen === "test" && <TestScreen world={world} theme={theme} />}
        {screen === "customize" && (
          <CustomizeScreen theme={theme} setTheme={setTheme} />
        )}
      </main>

      <footer
        style={{
          padding: "8px",
          textAlign: "center",
          borderTop: `1px solid ${theme.gridColor}`,
          fontSize: "0.75rem"
        }}
      >
        {BRAND.footerText}
      </footer>
    </div>
  );
};

export default App;
