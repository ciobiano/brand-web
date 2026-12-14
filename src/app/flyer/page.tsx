import Image from "next/image";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import PromptActions from "./PromptActions";

export const metadata = {
  title: "Free flyer prompt · Raph Obiano",
  description: "Get the Flyer Carousel prompt from Raph’s walkthrough and adapt the example to your business.",
};

export default async function FlyerPage() {
  const prompt = await readFile(join(process.cwd(), "public/flyer/flyer-carousel.md"), "utf8");

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-12 md:grid-cols-2 md:px-12 md:py-24">
      <div>
        <a className="text-lg font-medium underline underline-offset-4" href="https://www.tiktok.com/@sirr.raph">
          Raph · @sirr.raph
        </a>
        <h1 className="my-6 text-6xl font-extrabold leading-[0.98] tracking-[-0.055em] lg:text-8xl">
          Make your own flyer<span className="text-[#dd2f20]">.</span>
        </h1>
        <p className="max-w-lg text-xl leading-snug">
          Copy the free Flyer Carousel prompt into a new AI chat, or attach the downloaded file.
        </p>
        <PromptActions prompt={prompt} />
        <h2 className="mt-10 text-2xl font-extrabold">Try my example</h2>
        <p className="mt-3 text-lg">Add this after the prompt. Swap in your business name and city.</p>
        <blockquote className="my-5 border-l-4 border-[#dd2f20] pl-5 text-xl leading-snug">
          Make a scroll-stopping flyer for Medical Finesse Lab in Owerri. Show an HTML preview.
        </blockquote>
        <p className="text-base text-neutral-600">Original prompt by Koladele Olaitan (@publikphigor).</p>
      </div>
      <div className="flex justify-center overflow-hidden rounded-3xl bg-[#e1eee9] px-10 py-14 lg:py-20">
        <Image src="/flyer/example.svg" alt="Medical Finesse Lab flyer from Raph’s tutorial" width={1080} height={1350} priority unoptimized className="w-full max-w-sm rotate-[-4deg] shadow-2xl" />
      </div>
    </section>
  );
}
