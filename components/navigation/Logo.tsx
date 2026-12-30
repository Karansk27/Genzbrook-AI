import Image from "next/image";
import Link from "next/link";
import mark from "@/public/brand/genzbrook-mark.png";
import wordmark from "@/public/brand/genzbrook-wordmark.png";

export function Logo({ tagline }: { tagline?: boolean }) {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center gap-2.5" aria-label="Genzbrook AI home">
      <Image src={mark} alt="" className="h-10 w-auto" sizes="40px" priority />
      <span className="flex flex-col">
        <Image src={wordmark} alt="Genzbrook AI" className="wordmark h-[1.3rem] w-auto" sizes="170px" priority />
        {tagline && <span className="mt-1 text-xs font-medium text-ink">Flowing Intelligence.</span>}
      </span>
    </Link>
  );
}
