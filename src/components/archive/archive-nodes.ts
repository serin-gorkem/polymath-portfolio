export type TreeVariant = "mobile" | "desktop";

export type ArchiveNodeStatus = "active" | "inactive";

export type MobileLabelPlacement =
  | "bottom"
  | "left"
  | "right";

export type NodePosition = {
  x: number;
  y: number;
};

export type ArchiveNodeData = {
  id: string;
  label: string;
  status: ArchiveNodeStatus;
  description: string;
  detail: string;
  skills: string[];

  position: {
    desktop: NodePosition;
    mobile: NodePosition;
  };

  size?: number;
  href?: string;
  mobileLabelPlacement?: MobileLabelPlacement;
};

export const ARCHIVE_NODES: ArchiveNodeData[] = [
  {
    id: "videography",
    label: "Videography",
    status: "active",
    description:
      "Cinematic short-form content built around storytelling, rhythm and visual identity.",
    detail:
      "This archive contains commercial videos, social media campaigns, product cinematography and AI-assisted visual productions created for restaurants, hotels, automotive businesses and local brands.",
    skills: [
      "Video Editing",
      "Creative Direction",
      "Storyboarding",
      "Product Cinematography",
      "AI Video Production",
    ],
    position: {
      desktop: { x: 23, y: 34 },
      mobile: { x: 18, y: 34 },
    },
    size: 28,
    href: "/videography",
    mobileLabelPlacement: "bottom",
  },
  {
    id: "game-development",
    label: "Game Development",
    status: "active",
    description:
      "Gameplay systems and interactive prototypes developed through Unreal Engine, Unity, C++ and C#.",
    detail:
      "This archive contains independently developed games, gameplay prototypes and reusable systems including combat, inventory, player interaction, artificial intelligence and component-based gameplay architecture.",
    skills: [
      "Unreal Engine",
      "Unity",
      "C++",
      "C#",
      "Blueprints",
      "Gameplay Programming",
    ],
    position: {
      desktop: { x: 51, y: 17 },
      mobile: { x: 50, y: 16 },
    },
    size: 30,
    href: "/game-development",
    mobileLabelPlacement: "bottom",
  },
  {
    id: "web-development",
    label: "Web Development",
    status: "active",
    description:
      "Full-stack digital products built around usability, performance and clear visual systems.",
    detail:
      "This archive contains production websites, booking platforms, administration dashboards and interactive interfaces developed for real clients and independent products.",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "API Integration",
    ],
    position: {
      desktop: { x: 78, y: 36 },
      mobile: { x: 82, y: 35 },
    },
    size: 28,
    href: "/web-development",
    mobileLabelPlacement: "bottom",
  },
  {
    id: "3d-modelling",
    label: "3D Modelling",
    status: "inactive",
    description:
      "An evolving practice focused on environments, props and visual experimentation.",
    detail:
      "This archive contains exploratory studies rather than a consistent professional body of work. It represents an area being developed through practical experiments and game-related asset creation.",
    skills: [
      "Blender",
      "Hard Surface Modelling",
      "Environment Art",
      "Prop Modelling",
    ],
    position: {
      desktop: { x: 36, y: 25 },
      mobile: { x: 29, y: 27 },
    },
    size: 22,
    mobileLabelPlacement: "right",
  },
  {
    id: "game-animation",
    label: "Game Animation",
    status: "inactive",
    description:
      "An emerging interest in movement, gameplay responsiveness and character animation systems.",
    detail:
      "The focus is currently on understanding animation blueprints, state machines, montages, locomotion systems and the connection between animation and gameplay mechanics.",
    skills: [
      "Animation Blueprints",
      "State Machines",
      "Animation Montages",
      "Locomotion",
      "Unreal Engine",
    ],
    position: {
      desktop: { x: 64, y: 25 },
      mobile: { x: 71, y: 28 },
    },
    size: 22,
    mobileLabelPlacement: "left",
  },
  {
    id: "ai-creative-direction",
    label: "AI Creative Direction",
    status: "inactive",
    description:
      "Visual concepts and production workflows created by combining human direction with generative tools.",
    detail:
      "This archive explores image generation, video generation, visual continuity, prompt direction and the use of artificial intelligence inside commercial creative production.",
    skills: [
      "Prompt Direction",
      "AI Video",
      "AI Image Generation",
      "Visual Continuity",
      "Creative Workflows",
    ],
    position: {
      desktop: { x: 15, y: 48 },
      mobile: { x: 16, y: 48 },
    },
    size: 21,
    mobileLabelPlacement: "right",
  },
  {
    id: "ui-ux-design",
    label: "UI/UX Design",
    status: "inactive",
    description:
      "Interface concepts focused on hierarchy, usability and visual communication.",
    detail:
      "Although design is usually integrated into web-development work, this archive represents standalone interface studies, prototypes and product-design explorations.",
    skills: [
      "Figma",
      "Interface Design",
      "Wireframing",
      "Design Systems",
      "User Flows",
    ],
    position: {
      desktop: { x: 29, y: 49 },
      mobile: { x: 31, y: 59 },
    },
    size: 21,
    mobileLabelPlacement: "right",
  },
  {
    id: "motion-design",
    label: "Motion Design",
    status: "inactive",
    description:
      "An exploratory archive focused on transitions, interface motion and visual rhythm.",
    detail:
      "This field connects video editing, web interaction and game-interface design. The archive is still forming through loading sequences, title animations and interactive motion experiments.",
    skills: [
      "Motion Systems",
      "Interface Animation",
      "Transitions",
      "Motion",
      "Visual Rhythm",
    ],
    position: {
      desktop: { x: 72, y: 51 },
      mobile: { x: 69, y: 61 },
    },
    size: 21,
    mobileLabelPlacement: "left",
  },
  {
    id: "unreal-tools",
    label: "Unreal Tools",
    status: "inactive",
    description:
      "Experimental utilities and reusable systems designed to improve Unreal Engine workflows.",
    detail:
      "This archive will contain editor tools, reusable components, Blueprint utilities and small systems created while solving practical game-development problems.",
    skills: [
      "Unreal Engine",
      "Editor Utilities",
      "Blueprint Tools",
      "C++ Components",
      "Reusable Systems",
    ],
    position: {
      desktop: { x: 86, y: 49 },
      mobile: { x: 84, y: 50 },
    },
    size: 21,
    mobileLabelPlacement: "left",
  },
];
