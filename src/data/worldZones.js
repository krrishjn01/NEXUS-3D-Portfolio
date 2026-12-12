// Spatial destination waypoints along a curved 3D corridor for The Nexus Meridian.

export const WORLD_ZONES = [
  {
    id: 'arrival',
    index: '01',
    label: 'Arrival',
    subtitle: 'Arrival Nexus',
    cameraPos: [0, 0.85, 6.2],
    lookAt: [0, 0.2, 0],
    anchor: [0, -1.65, 0],
  },
  {
    id: 'identity',
    index: '02',
    label: 'Identity',
    subtitle: 'Identity Archive',
    cameraPos: [-3.8, 1.3, -13.2],
    lookAt: [-2.2, 0.35, -20],
    anchor: [-2.2, -1.65, -20],
  },
  {
    id: 'skills',
    index: '03',
    label: 'Skills',
    subtitle: 'Tech Matrix',
    cameraPos: [4.2, 1.5, -33.2],
    lookAt: [2.4, 0.3, -40],
    anchor: [2.4, -1.65, -40],
  },
  {
    id: 'projects',
    index: '04',
    label: 'Projects',
    subtitle: 'Project Dimension',
    cameraPos: [-3.4, 1.35, -53.0],
    lookAt: [-1.8, 0.45, -60],
    anchor: [-1.8, -1.65, -60],
  },
  {
    id: 'contact',
    index: '05',
    label: 'Contact',
    subtitle: 'Signal Beacon',
    cameraPos: [0, 1.25, -73.0],
    lookAt: [0, 0.45, -80],
    anchor: [0, -1.65, -80],
  },
];

// Camera focus targets when clicking a specific 3D project portal in Destination 04
export const PROJECT_PORTAL_VIEWS = {
  novabuild: {
    cameraPos: [-3.45, 0.85, -56.6],
    lookAt: [-3.65, 0.45, -60.4],
  },
  'inventory-system': {
    cameraPos: [0.05, 0.85, -56.6],
    lookAt: [0.05, 0.45, -60.4],
  },
};

// Movement bounds for Free Exploration Mode
export const EXPLORE_BOUNDS = {
  minX: -10,
  maxX: 10,
  minY: -0.6,
  maxY: 6.5,
  minZ: -86,
  maxZ: 10,
};
