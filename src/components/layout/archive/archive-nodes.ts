export type TreeVariant = "mobile" | "desktop";

export type NodePosition = {
  x: number;
  y: number;
};

export type ArchiveNodeData = {
  id: string;
  label: string;
  status: "active" | "inactive";

  position: {
    desktop: NodePosition;
    mobile: NodePosition;
  };

  size?: number;
};

export const ARCHIVE_NODES: ArchiveNodeData[] = [
  // Ana uzmanlıklar
  {
    id: "videography",
    label: "Videography",
    status: "active",

    position: {
      desktop: { x: 23, y: 34 },
      mobile: { x: 24, y: 34 },
    },

    size: 28,
  },

  {
    id: "game-development",
    label: "Game Development",
    status: "active",

    position: {
      desktop: { x: 51, y: 17 },
      mobile: { x: 52, y: 17 },
    },

    size: 30,
  },

  {
    id: "web-development",
    label: "Web Development",
    status: "active",

    position: {
      desktop: { x: 78, y: 36 },
      mobile: { x: 77, y: 35 },
    },

    size: 28,
  },

  // İlgi duyulan / gelişmekte olan alanlar
  {
    id: "3d-modelling",
    label: "3D Modelling",
    status: "inactive",
    position: {
      desktop: { x: 36, y: 25 },
      mobile: { x: 31, y: 27 },
    },
    size: 22,
  },
  {
    id: "game-animation",
    label: "Game Animation",
    status: "inactive",
    position: {
      desktop: { x: 64, y: 25 },
      mobile: { x: 68, y: 28 },
    },
    size: 22,
  },
  {
    id: "ai-creative-direction",
    label: "AI Creative Direction",
    status: "inactive",
    position: {
      desktop: { x: 15, y: 48 },
      mobile: { x: 18, y: 43 },
    },
    size: 20,
  },
  {
    id: "unreal-tools",
    label: "Unreal Tools",
    status: "inactive",
    position: {
      desktop: { x: 86, y: 49 },
      mobile: { x: 83, y: 44 },
    },
    size: 20,
  },
];
