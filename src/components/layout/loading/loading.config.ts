export const FRAGMENT_COUNT = 44;

export const INITIALIZING_DURATION_MS = 5800;

export const INITIALIZING_DURATION_SECONDS = INITIALIZING_DURATION_MS / 1000;

export const GATHER_DURATION_SECONDS = 1.5;

export const GATHER_BUFFER_MS = 100;

export const TREE_COLUMNS = 12;

export const TREE_ROWS = 8;

export const TREE_REVEAL_DURATION_SECONDS = 2;

export const TREE_START_DELAY_MS =
  INITIALIZING_DURATION_MS + GATHER_DURATION_SECONDS * 1000 + GATHER_BUFFER_MS;

export const TREE_DESKTOP_SRC = "/images/archive/tree-desktop.png";

export const TREE_MOBILE_SRC = "/images/archive/tree-mobile.png";

/**
 * Fragment vakumunun ulaşacağı nokta.
 * Ağacın artık sayfanın dibinde olduğu için
 * kök noktasını da aşağı taşıyoruz.
 */
export const ROOT_X_RATIO = 0.5;

export const ROOT_Y_RATIO = 0.96;
