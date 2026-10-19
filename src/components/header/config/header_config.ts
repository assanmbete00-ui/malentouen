import {
  PUBLIC_TOP_BAR_HEIGHT,
  PUBLIC_HEADER_HEIGHT,
  PUBLIC_COMPACT_HEADER_HEIGHT,
} from "@constants/layout";

export const HEADER_CONFIG = {
  SHOW_TOP_BAR: true,

  SHOW_LANGUAGE_SELECTOR: true,

  SHOW_SEARCH_BUTTON: false,

  SHOW_ADMIN_BUTTON: true,

  ENABLE_STICKY: true,

  ENABLE_SCROLL_SHADOW: true,

  ENABLE_COMPACT_ON_SCROLL: true,

  ENABLE_TRANSPARENT_HEADER: true,

  ENABLE_SOLID_ON_HOVER: true,

  TOP_BAR_HEIGHT: PUBLIC_TOP_BAR_HEIGHT,

  HEADER_HEIGHT: PUBLIC_HEADER_HEIGHT,

  COMPACT_HEADER_HEIGHT: PUBLIC_COMPACT_HEADER_HEIGHT,

  SCROLL_TRIGGER: 80,

  ADMIN_PATH: "/admin/login",

  BRAND: {
    DISPLAY_NAME: "Chefferie Traditionnelle de Malentouen",
    SHORT_NAME: "Malentouen",
    TAGLINE: "Patrimoine • Tradition • Développement",
  },
} as const;

export type HeaderConfig = typeof HEADER_CONFIG;
