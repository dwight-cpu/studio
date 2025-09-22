import { Share2 } from "lucide-react";

export default function Logo() {
  return (
    <div className="flex items-center gap-2 text-primary">
      <Share2 className="h-6 w-6" />
      <span className="font-bold text-xl text-foreground">Volicron Marketplace</span>
    </div>
  );
}
