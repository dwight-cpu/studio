import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex items-center gap-2 text-primary">
      {/* 
        This is a placeholder. 
        Please upload your logo.png to the 'public' directory.
      */}
      <Image src="https://picsum.photos/seed/logo/32/32" alt="Technology Marketplace Logo" width={32} height={32} />
      <span className="font-bold text-xl text-foreground">Technology Marketplace</span>
    </div>
  );
}
