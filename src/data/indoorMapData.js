
export const floors = [
  {
    id: 0,
    name: "Ground Floor",
    image: "/maps/indoor-ground.png",
  },
  {
    id: 1,
    name: "First Floor",
    image: "/maps/indoor-first.png",
  },
  {
    id: 2,
    name: "Second Floor",
    image: "/maps/indoor-second.png",
  },
];

export const nodes = [
  // Ground floor
  { id: "g-entry", name: "Main Entrance", floor: 0, x: 100, y: 580 },
  { id: "g-lobby", name: "Main Lobby", floor: 0, x: 300, y: 580 },
  { id: "g-stairs", name: "Stairs A", floor: 0, x: 500, y: 400 },
  { id: "g-office", name: "Administrative Office", floor: 0, x: 750, y: 400 },

  // First floor
  { id: "f1-stairs", name: "Stairs A", floor: 1, x: 500, y: 400 },
  { id: "f1-corridor", name: "First Floor Corridor", floor: 1, x: 500, y: 250 },
  { id: "f1-class", name: "Classroom 101", floor: 1, x: 750, y: 250 },
  { id: "f1-lab", name: "Computer Lab 1", floor: 1, x: 750, y: 100 },

  // Second floor
  { id: "f2-stairs", name: "Stairs A", floor: 2, x: 500, y: 400 },
  { id: "f2-corridor", name: "Second Floor Corridor", floor: 2, x: 500, y: 250 },
  { id: "f2-lab", name: "Computer Lab 2", floor: 2, x: 750, y: 250 },
  { id: "f2-library", name: "Library", floor: 2, x: 750, y: 100 },
];

export const connections = [
  // Ground floor
  ["g-entry", "g-lobby", 2],
  ["g-lobby", "g-stairs", 3],
  ["g-lobby", "g-office", 4],

  // Ground to first floor
  ["g-stairs", "f1-stairs", 5],

  // First floor
  ["f1-stairs", "f1-corridor", 2],
  ["f1-corridor", "f1-class", 3],
  ["f1-class", "f1-lab", 2],

  // First to second floor
  ["f1-stairs", "f2-stairs", 5],

  // Second floor
  ["f2-stairs", "f2-corridor", 2],
  ["f2-corridor", "f2-lab", 3],
  ["f2-lab", "f2-library", 2],
];

export const destinations = [
  { id: "g-office", name: "Administrative Office", floor: 0 },
  { id: "f1-class", name: "Classroom 101", floor: 1 },
  { id: "f1-lab", name: "Computer Lab 1", floor: 1 },
  { id: "f2-lab", name: "Computer Lab 2", floor: 2 },
  { id: "f2-library", name: "Library", floor: 2 },
];

export const getShortestPath = (start, end) => {
  const distance = {};
  const previous = {};
  const unvisited = new Set(nodes.map(node => node.id));

  nodes.forEach(node => {
    distance[node.id] = Infinity;
  });

  if (!unvisited.has(start) || !unvisited.has(end)) {
    return [];
  }

  distance[start] = 0;

  while (unvisited.size > 0) {
    let current = null;

    for (const id of unvisited) {
      if (
        current === null ||
        distance[id] < distance[current]
      ) {
        current = id;
      }
    }

    if (current === null || distance[current] === Infinity) break;
    if (current === end) break;

    unvisited.delete(current);

    connections.forEach(([a, b, cost]) => {
      let neighbor = null;

      if (a === current) neighbor = b;
      if (b === current) neighbor = a;

      if (neighbor && unvisited.has(neighbor)) {
        const newDistance = distance[current] + cost;

        if (newDistance < distance[neighbor]) {
          distance[neighbor] = newDistance;
          previous[neighbor] = current;
        }
      }
    });
  }

  if (distance[end] === Infinity) return [];

  const path = [];
  let current = end;

  while (current) {
    path.unshift(current);
    if (current === start) break;
    current = previous[current];
  }

  return path[0] === start ? path : [];
};
