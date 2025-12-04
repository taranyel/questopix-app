import { Container } from "../../Container";
import { SectionHeader } from "../../SectionHeader";
import { FeatureItem } from "./editor/FeatureItem";
import { MapPreview } from "./editor/MapPreview";
import { mockFeatures } from "src/lib/mockData/features.ts";
import { STRINGS } from 'src/lib/strings';

export const EditorSection = () => {
  return (
    <section className="bg-background-primary py-12 md:py-16 lg:py-20">
      <Container>
        <SectionHeader
          title={STRINGS.editor.title}
          subtitle={STRINGS.editor.subtitle}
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
          <div className="w-full lg:w-[42%] flex-shrink-0">
            <MapPreview />
          </div>
        </div>
      </Container>
    </section>
  );
};
