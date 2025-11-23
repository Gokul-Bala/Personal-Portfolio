import Hero3DScene from "@/components/ui/hero-3d-scene";
import TypingAnimation from "@/components/ui/typing-animation";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative h-[90vh] min-h-[700px] w-full flex items-center justify-center text-center overflow-hidden">
      <Hero3DScene />
      <div className="relative z-10 flex flex-col items-center p-4">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-headline text-glow">
          Gokul Bala S
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-muted-foreground">
          Full Stack Developer
        </p>
        <div className="mt-6 h-10 text-lg md:text-xl text-accent font-code">
          <TypingAnimation />
        </div>
        <Link href="#projects" passHref>
           <Button variant="outline" className="mt-8 group bg-transparent border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300 shadow-[0_0_15px_0] shadow-accent/30 hover:shadow-accent/70">
              View My Work
             <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
           </Button>
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
