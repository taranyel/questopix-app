import { Container } from "../../Container";
import { SectionHeader } from "../../SectionHeader";
import { FeatureItem } from "./editor/FeatureItem";
import { MapPreview } from "./editor/MapPreview";
import { mockFeatures } from "src/lib/mockData/features.ts";

export const EditorSection = () => {
  return (
    <section className="bg-background-primary py-12 md:py-16 lg:py-20">
      <Container>
        <SectionHeader
          title="Intuitivní editor & mobilní appka"
          subtitle="Navrhuj hry na počítači, hraj je v mobilu. Všechno spolu dokonale funguje."
        />

        {/* Content */}
        <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-12 lg:gap-16">
          {/* Features List */}
          <div className="flex-1 space-y-6 md:space-y-8 w-full">
            {mockFeatures.map((feature, index) => (
              <FeatureItem
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>

          {/* Map Preview */}
          <div className="flex-1 w-full">
            <MapPreview />
          </div>
        </div>
      </Container>
    </section>
  );
};
