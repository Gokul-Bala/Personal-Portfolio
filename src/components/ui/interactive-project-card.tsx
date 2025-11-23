import Image from "next/image";
import type { ImagePlaceholder } from "@/lib/placeholder-images";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  liveLink: string;
  githubLink: string;
};

type InteractiveProjectCardProps = {
  project: Project;
};

const InteractiveProjectCard = ({ project }: InteractiveProjectCardProps) => {
  const placeholder = PlaceHolderImages.find((p) => p.id === project.id) as ImagePlaceholder;
  const { title, description, techStack, liveLink, githubLink } = project;

  return (
    <div className="[perspective:1000px] group w-full h-80">
      <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
        {/* Front */}
        <div className="absolute inset-0 [backface-visibility:hidden]">
          <Image
            src={placeholder.imageUrl}
            alt={title}
            width={600}
            height={400}
            data-ai-hint={placeholder.imageHint}
            className="w-full h-full object-cover rounded-xl"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-xl">
            <h3 className="text-xl font-bold font-headline text-white">{title}</h3>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 h-full w-full rounded-xl glass-card px-6 py-4 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <div className="flex flex-col h-full justify-between">
            <div>
              <h3 className="text-xl font-bold font-headline text-white mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{description}</p>
              <div className="flex flex-wrap gap-2 justify-center mb-4">
                {techStack.map((tech) => (
                  <Badge key={tech} variant="secondary" className="font-code bg-primary/20 border-primary/50 text-primary-foreground/80">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex justify-center gap-4">
              <Button variant="outline" size="sm" asChild className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                <a href={githubLink} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" /> Code
                </a>
              </Button>
              <Button variant="default" size="sm" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href={liveLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveProjectCard;
