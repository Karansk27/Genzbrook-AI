import Image from "next/image";
import mark from "@/public/brand/genzbrook-mark.png";

export function StatusScreen({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-20 text-center">
      <Image src={mark} alt="" className="drift w-24" sizes="96px" />
      <h1 className="h-section mt-8">{title}</h1>
      <p className="lead mt-4 max-w-md">{text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
    </section>
  );
}
