import React, { useEffect, useState } from "react";
import { World, TileType } from "../types";
import { Theme } from "../theme";

type Props = {
  world: World;
  theme: Theme;
};

const tileColor = (type: TileType | null, theme: Theme): string => {
  if (!type) return theme.gridColor;
  switch (type) {
    case "player":
      return theme.playerColor;
    case "enemy":
      return theme.enemyColor;
    case "grass":
      return "#228B22";
    case "water":
      return "#1E90FF";
    case "wall":
      return "#555555";
    case "coin":
      return "#FFD700";
    case "key":
      return "#FFA500";
    case "door":
      return "#8B4513";
    default:
      return theme.gridColor;
  }
};

const PlayScreen: React.FC<Props> = ({ world, theme }) => {
  const [playerPos, setPlayerPos] = useState<{ x: number; y: number } | null>(
    null
  );
  const [score, setScore] = useState(0);

  useEffect(() => {
    for (const row of world.grid) {
      for (const tile of row) {
        if (tile.type === "player") {
          setPlayerPos({ x: tile.x, y: tile.y });
          return;
        }
      }
    }
  }, [world]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!playerPos) return;
      let nx = playerPos.x;
      let ny = playerPos.y;
      if (e.key === "ArrowUp") ny -= 1;
      else if (e.key === "ArrowDown") ny += 1;
      else if (e.key === "ArrowLeft") nx -= 1;
      else if (e.key === "ArrowRight") nx += 1;
      else return;

      if (
        ny < 0 ||
        ny >= world.grid.length ||
        nx < 0 ||
        nx >= world.grid[0].length
      )
        return;

      const target = world.grid[ny][nx];
      if (target.type === "wall") return;
      if (target.type === "coin") setScore((s) => s + 1);

      setPlayerPos({ x: nx, y: ny });
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [playerPos, world]);

  return (
    <div>
      <div style={{ marginBottom: 8, fontSize: "0.85rem" }}>
        🎮 Use arrow keys to move — Score: {score}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${world.grid[0].length}, 28px)`,
          gridTemplateRows: `repeat(${world.grid.length}, 28px)`,
          gap: 2
        }}
      >
        {world.grid.flat().map((tile) => {
          const isPlayer =
            playerPos && tile.x === playerPos.x && tile.y === playerPos.y;
          return (
            <div
              key={`${tile.x}-${tile.y}`}
              style={{
                width: 28,
                height: 28,
                borderRadius: 4,
                border: "1px solid #222",
                backgroundColor: isPlayer
                  ? theme.playerColor
                  : tileColor(
                      tile.type === "player" ? null : tile.type,
                      theme
                    )
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default PlayScreen;
