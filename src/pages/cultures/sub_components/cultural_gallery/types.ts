import type { ReactNode } from "react";
import type { MediaLightboxLabels } from "@components/media_lightbox/types";
import type { GalleryItem } from "../../types";

export type CulturalGallerySectionProps = {
  id: string;
  eyebrow: ReactNode;
  title: ReactNode;
  description: ReactNode;
  lightboxLabels: MediaLightboxLabels;
  items: GalleryItem[];
};
