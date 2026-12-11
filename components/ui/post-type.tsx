import { Clapperboard, GalleryHorizontal, Image as ImageIcon, Smartphone } from "lucide-react";
import type { PostType } from "@/lib/i18n";

/** How each kind of social post looks in the content calendars (fill + readable icon colour). */
export const POST_STYLE: Record<PostType, { icon: React.ComponentType<{ className?: string }>; cls: string }> = {
  carousel: { icon: GalleryHorizontal, cls: "bg-brand-purple-strong text-white" },
  reel: { icon: Clapperboard, cls: "bg-[#C2455C] text-white" },
  post: { icon: ImageIcon, cls: "bg-brand-yellow text-[#18181B]" },
  story: { icon: Smartphone, cls: "bg-[#0E7A3A] text-white" },
};

/** A sample week: which day gets which post. */
export const SAMPLE_WEEK: { day: number; type: PostType }[] = [
  { day: 0, type: "carousel" },
  { day: 2, type: "reel" },
  { day: 4, type: "post" },
  { day: 5, type: "story" },
];
