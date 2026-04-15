import React from "react";
import { World, TileType } from "../types";
import { Theme } from "../theme";
import Grid from "./Grid";

type Props = {
  world: World;
  setWorld: (w: World) => void;
  theme: Theme;
};

const palette: TileType[] = [
  "grass",
  "water",
  "wall",
  "coin",
  "key",
  "door",
  "enemy",
  "player"
];

const BuildScreen: React.FC<Props> = ({ world, setWorld, theme }) => {
  const [selected, setSelected] = React.useState<TileType>("player");

  return (
    <div style={{ display: "flex", gap: 8 }}>
      <div style={{ minWidth: 80 }}>
        <div style={{ marginBottom: 4, fontSize: "0.8rem" }}>Lil Vadi:</div>
        <div style={{ marginBottom: 8, fontSize: "0.8rem" }}>"Tap a block."</div>
        {palette.map((t) => (
          <button
            key={t}
            onClick={() => setSelected(t)}
            style={{
              display: "block",
              width: "100%",
              marginBottom: 4,
              padding: "4px 6px",
              fontSize: "0.75rem",
              borderRadius: 4,
              border:
                selected === t
                  ? `2px solid ${theme.buttonColor}`
                  : "1px solid #555",
              backgroundColor: "#111",
              color: "#fff",
              textTransform: "uppercase"
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <Grid world={world} setWorld={setWorld} selected={selected} theme={theme} />
    </div>
  );
};

export default BuildScreen;
