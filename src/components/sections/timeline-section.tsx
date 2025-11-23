import { timeline } from "@/lib/data";
import TimelineItem from "@/components/ui/timeline-item";

const TimelineSection = () => {
  return (
    <section id="timeline" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-headline">My Journey</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A timeline of my career and education.
          </p>
        </div>
        <div className="relative max-w-3xl mx-auto">
           <div className="absolute top-0 left-4 md:left-1/2 w-0.5 h-full bg-border -translate-x-1/2"></div>
           <div className="space-y-12">
            {timeline.map((item, index) => (
                <TimelineItem key={index} item={item} index={index} />
            ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
