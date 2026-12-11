import Image from "next/image";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100svh] items-center overflow-hidden bg-obsidian">
      <Image src="/projects/defne-apt.jpg" alt="Hacıosmanoğlu Yapı" width={1920} height={1080} priority sizes="100vw" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/40" />
      <div className="container-page relative py-32 text-center">
        <p className="font-mono text-sm tracking-[0.3em] text-gold">404</p>
        <h1 className="mx-auto mt-4 max-w-2xl font-display text-display-lg text-porcelain">
          Aradığınız sayfa burada değil.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-porcelain/70">
          Sayfa taşınmış ya da kaldırılmış olabilir. Ama sağlam binalarımız yerli yerinde.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/">Ana Sayfaya Dön</Button>
          <Button href="/projeler" variant="outline">
            Projelerimizi Görün
          </Button>
        </div>
      </div>
    </div>
  );
}
