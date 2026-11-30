"use client";
import { useLenis } from "@/lib/gsap";
import { CustomCursor } from "@/components/CustomCursor";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";

export default function Home() {
  useLenis();

  return (
    <>
      <CustomCursor />
      <Nav />
      <main className="bg-[var(--bg)]">
        <Hero />
        <About />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
