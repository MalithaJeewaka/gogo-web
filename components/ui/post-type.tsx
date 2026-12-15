import { Clapperboard, GalleryHorizontal, Image as ImageIcon, Smartphone } from "@/components/ui/icons";
import type { PostType } from "@/lib/i18n";

/** Social post styles strictly using the 4 GOGO logo colours (#8B67CE, #FC636B, #FBBC05, #6A67CE). */
export const POST_STYLE: Record<PostType, { icon: React.ComponentType<{ className?: string }>; cls: string }> = {
  carousel: { icon: GalleryHorizontal, cls: "bg-[#8B67CE] text-white" },
  reel: { icon: Clapperboard, cls: "bg-[#FC636B] text-[#1B1B1B]" },
  post: { icon: ImageIcon, cls: "bg-[#FBBC05] text-[#1B1B1B]" },
  story: { icon: Smartphone, cls: "bg-[#6A67CE] text-white" },
};

/** A sample week: which day gets which post. */
export const SAMPLE_WEEK: { day: number; type: PostType }[] = [
  { day: 0, type: "carousel" },
  { day: 2, type: "reel" },
  { day: 4, type: "post" },
  { day: 5, type: "story" },
];
