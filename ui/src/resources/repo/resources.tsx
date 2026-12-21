import { ICONS } from "@/lib/icons";
import { Section, SectionProps } from "mogh_ui";
import ResourceTable from "../table";
import { useT } from "@/lib/i18n";

export interface RepoLinkedResourcesSectionProps extends Omit<
  SectionProps,
  "children"
> {
  repoId: string;
}

export default function RepoLinkedResourcesSection({
  repoId,
  ...sectionProps
}: RepoLinkedResourcesSectionProps) {
  const t = useT();
  return (
    <Section gap="lg" {...sectionProps}>
      <Section title={t("Stacks")} icon={<ICONS.Stack size="1.3rem" />}>
        <ResourceTable
          type="Stack"
          newProps={{ repoId }}
          specific={{ linked_repos: [repoId] }}
        />
      </Section>
      <Section title={t("Builds")} icon={<ICONS.Build size="1.3rem" />}>
        <ResourceTable
          type="Build"
          newProps={{ repoId }}
          specific={{ linked_repos: [repoId] }}
        />
      </Section>
      <Section title={t("Syncs")} icon={<ICONS.ResourceSync size="1.3rem" />}>
        <ResourceTable
          type="ResourceSync"
          newProps={{ repoId }}
          specific={{ linked_repos: [repoId] }}
        />
      </Section>
    </Section>
  );
}
