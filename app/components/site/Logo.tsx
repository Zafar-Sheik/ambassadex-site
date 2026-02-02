import Image from "next/image";

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <Image
        src="/logo.png"
        alt="Ambassadex logo"
        width={34}
        height={34}
        priority
      />
      <span className="text-sm font-semibold tracking-tight">Ambassadex</span>
    </div>
  );
}
