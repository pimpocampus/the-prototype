type World = {
  id: string;
  name: string;
  data: unknown;
};

const worlds = new Map<string, World>();

export function saveWorld(world: World) {
  worlds.set(world.id, world);
}

export function getWorld(id: string) {
  return worlds.get(id) || null;
}

export function listWorlds() {
  return Array.from(worlds.values());
}
