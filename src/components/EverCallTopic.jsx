import { Check } from "lucide-react";
import { Badge } from "./ui/badge";

export default function EverCallTopic({
                         children,
                         badge = 'EverCall DialogEngine',
                         title,
                         description,
                         features,
                       }) {
  return (
    <div id="TopicTreeTopic" className="w-full h-dvh">
      <div className="max-w-7xl mx-auto w-full h-full flex items-center">
      <div className="w-full flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
        <div className="md:max-w-xl">
          <div className="flex gap-4 flex-col">
            {badge && (
              <div className="badge-box">
                <Badge variant="outline">{badge}</Badge>
              </div>
            )}
            <div className="flex gap-2 flex-col">
              <h2
                className="topic-title text-2xl md:text-3xl lg:text-5xl tracking-tighter max-w-xl text-left font-regular">
                {title}
              </h2>
              <p
                className="topic-description text-base md:text-lg leading-relaxed tracking-tight text-muted-foreground max-w-xl text-left mb-6">
                {description}
              </p>
            </div>
          </div>
          {features.map((feature, index) => (
            <div key={index} className="topic-row flex flex-row gap-4 items-start mb-4">
              <Check className="w-4 h-4 mt-2 flex-shrink-0"/>
              <div className="flex-1 min-w-0 flex flex-col gap-2">
                <p className="text-lg md:text-xl">{feature.title}</p>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-md flex-1">
            <div className="w-full h-full right-con">
              {children}
            </div>
          </div>
      </div>
      </div>
    </div>
  );
}

