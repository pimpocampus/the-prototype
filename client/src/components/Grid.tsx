import React from "react";
import { World, TileType } from "../types";
import { Theme } from "../theme";

type Props = {
  world: World;
  setWorld: (w: World) => void;
  selected: TileType;
  theme: Theme;
};

const Grid: React.FC<Props> = ({ world, setWorld, selected, theme }) => {
  const handleClick = (x: number, y: number) => {
    const newGrid = world.grid.map((row) =>
      row.map((tile) =>
        tile.x === x && tile.y === y ? { ...tile, type: selected } : tile
      )
    );
    setWorld({ ...world, grid: newGrid });
  };

  const tileColor = (type: TileType | null): string => {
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

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${world.grid[0].length}, 28px)`,
        gridTemplateRows: `repeat(${world.grid.length}, 28px)`,
        gap: 2
      }}
    >
      {world.grid.flat().map((tile) => (
        <button
          key={`${tile.x}-${tile.y}`}
          onClick={() => handleClick(tile.x, tile.y)}
          style={{
            width: 28,
            height: 28,
            borderRadius: 4,
            border: `1px solid #222`,
            backgroundColor: tileColor(tile.type),
            padding: 0
          }}
        />
      ))}
    </div>
  );
};

export default Grid;
