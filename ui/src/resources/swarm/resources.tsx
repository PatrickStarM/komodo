import { ICONS } from "@/lib/icons";
import { Section, SectionProps } from "mogh_ui";
import ResourceTable from "../table";
import { useT } from "@/lib/i18n";

export interface SwarmHostedResourcesSectionProps extends Omit<
  SectionProps,
  "children"
> {
  swarmId: string;
}

export default function SwarmHostedResourcesSection({
  swarmId,
  ...sectionProps
}: SwarmHostedResourcesSectionProps) {
  const t = useT();
  return (
    <Section gap={48} {...sectionProps}>
      <Section title={t("Stacks")} icon={<ICONS.Stack size="1.3rem" />}>
        <ResourceTable
          type="Stack"
          newProps={{ swarmId }}
          specific={{ swarm_ids: [swarmId] }}
        />
      </Section>
      <Section title={t("Deployments")} icon={<ICONS.Deployment size="1.3rem" />}>
        <ResourceTable
          type="Deployment"
          newProps={{ swarmId }}
          specific={{ swarm_ids: [swarmId] }}
        />
      </Section>
    </Section>
  );
}
