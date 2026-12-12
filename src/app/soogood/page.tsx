import type { Metadata } from "next";
import Feed from "@/components/Feed";

export const metadata: Metadata = {
  title: "SooGood — Korean recipes from LOVE SOO",
  description: "Watch LOVE SOO cook Korean food in short clips. Get the recipe, the substitutes and the ingredients to make it at home.",
  alternates: { canonical: "/soogood/" },
};

export default function SooGoodPage() {
  return <Feed />;
}
