import Image from "next/image";
import Link from "next/link";

export function AdminBrand() {
  return (
    <Link href="/" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-sm font-display text-lg font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
      <Image src="/images/falconIc.png" alt="" width={32} height={32} className="size-8 object-contain" />
      Vipekit
    </Link>
  );
}
