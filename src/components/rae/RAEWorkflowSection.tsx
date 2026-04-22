"use client";

interface RAEWorkflowSectionProps {
  content: {
    sectionLabel: string;
    title: string;
    steps: Array<{ num: string; title: string; desc: string }>;
  };
}

export function RAEWorkflowSection({ content }: RAEWorkflowSectionProps) {
  return (
    <section id="research" className="py-16 lg:py-24 bg-tinted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10">
          <p className="text-sm font-medium text-primary/70 mb-2 tracking-wider uppercase">
            {content.sectionLabel}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            {content.title}
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {content.steps.map((step, i) => (
            <div key={i} className="relative">
              <div className="bg-white rounded-xl border border-border/50 p-5 text-center h-full">
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  {step.num}
                </div>
                <h3 className="font-semibold text-sm mb-2">{step.title}</h3>
                <p className="text-xs text-muted-foreground">{step.desc}</p>
              </div>
              {/* Connector Line */}
              {i < content.steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}