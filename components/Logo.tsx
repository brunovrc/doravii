import Image from "next/image";

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image
        src="/logo-mark.png"
        alt="Doravii"
        width={size}
        height={size}
        priority
        className="rounded-lg"
      />
      <span className="text-lg font-semibold tracking-tight text-foreground">
        Doravii
      </span>
    </span>
  );
}
