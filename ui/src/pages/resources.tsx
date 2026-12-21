import { useResourceParamType, useSetTitle } from "@/lib/hooks";
import { ResourceComponents, UsableResource } from "@/resources";
import { Page } from "mogh_ui";
import ResourceNotFound from "@/resources/not-found";
import ResourceTable from "@/resources/table";
import { resourceTypeLabel, useT } from "@/lib/i18n";

export default function Resources({ _type }: { _type?: UsableResource }) {
  const t = useT();
  const __type = useResourceParamType();
  const type = _type ? _type : __type;

  useSetTitle(type ? resourceTypeLabel(type, true) : t("Not Found"));

  // A first segment naming no resource type (eg. /settings).
  if (!type) {
    return <ResourceNotFound type={undefined} />;
  }

  const RC = ResourceComponents[type];

  return (
    <Page
      title={resourceTypeLabel(type, true)}
      icon={RC.Icon}
      description={<RC.Description />}
    >
      <ResourceTable
        type={type}
        showTagsQuery
        showTemplateQuery
        showAvailableUpdatesQuery
      />
    </Page>
  );
}
