import { ICONS } from "@/lib/icons";
import { Section, SectionProps } from "mogh_ui";
import ResourceTable from "../table";
import { useT } from "@/lib/i18n";

export interface ServerHostedResourcesSectionProps extends Omit<
  SectionProps,
  "children"
> {
  serverId: string;
}

export default function ServerHostedResourcesSection({
  serverId,
  ...sectionProps
}: ServerHostedResourcesSectionProps) {
  const t = useT();
  return (
    <Section gap={48} {...sectionProps}>
      <Section title={t("Stacks")} icon={<ICONS.Stack size="1.3rem" />}>
        <ResourceTable
          type="Stack"
          newProps={{ serverId }}
          specific={{ server_ids: [serverId] }}
        />
      </Section>
      <Section title={t("Deployments")} icon={<ICONS.Deployment size="1.3rem" />}>
        <ResourceTable
          type="Deployment"
          newProps={{ serverId }}
          specific={{ server_ids: [serverId] }}
        />
      </Section>
      <Section title={t("Repos")} icon={<ICONS.Repo size="1.3rem" />}>
        <ResourceTable
          type="Repo"
          newProps={{ serverId }}
          specific={{ server_ids: [serverId] }}
        />
      </Section>
    </Section>
  );
}
