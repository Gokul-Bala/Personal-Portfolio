import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

type TimelineEvent = {
  date: string;
  title: string;
  company: string;
  description: string;
};

type TimelineItemProps = {
  item: TimelineEvent;
  index: number;
};

const TimelineItem = ({ item, index }: TimelineItemProps) => {
  const isOdd = index % 2 !== 0;

  return (
    <div className={`relative flex items-center ${isOdd ? 'md:flex-row-reverse' : 'md:flex-row'} w-full`}>
      <div className="hidden md:flex w-1/2"></div>
      <div className={`w-full md:w-1/2 ${isOdd ? 'md:pr-8' : 'md:pl-8'}`}>
        <div className="absolute top-5 left-4 md:left-1/2 w-4 h-4 rounded-full bg-accent -translate-x-1/2" style={{ filter: "drop-shadow(0 0 5px hsl(var(--accent)))" }}></div>
        <Card className="glass-card animate-fadeIn" style={{ animationDelay: `${index * 150}ms`}}>
          <CardHeader>
            <div className="flex justify-between items-baseline">
                <CardTitle className="font-headline">{item.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{item.date}</p>
            </div>
            <CardDescription className="text-accent">{item.company}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{item.description}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TimelineItem;
