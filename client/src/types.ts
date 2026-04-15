export type TileType =
  | "grass"
  | "water"
  | "wall"
  | "coin"
  | "key"
  | "door"
  | "enemy"
  | "player";

export type Tile = {
  x: number;
  y: number;
  type: TileType | null;
};

export type Rule = {
  id: string;
  when: "touch";
  a: "player";
  b: "coin" | "door" | "enemy";
  action: "addScore" | "win" | "lose";
  value?: number;
};

export type World = {
  id: string;
  name: string;
  grid: Tile[][];
  rules: Rule[];
};
