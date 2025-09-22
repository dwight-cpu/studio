import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex items-center gap-2 text-primary">
      <Image src="/logo.png" alt="Technology Marketplace Logo" width={32} height={32} />
      <span className="font-bold text-xl text-foreground">Technology Marketplace</span>
    </div>
  );
}
