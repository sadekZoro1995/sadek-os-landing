import SectionHeading from "./SectionHeading";
import FeatureCard from "./FeatureCard";
import { features } from "../data/siteData";

export default function Features() {
  return (
    <section id="capabilities" className="py-24 sm:py-32">
      <div className="page-shell">
        <SectionHeading
          eyebrow="Capabilities"
          title="Modular by design. Coordinated by intelligence."
          description="Each capability is independently testable, observable, and replaceable—without breaking the system around it."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
