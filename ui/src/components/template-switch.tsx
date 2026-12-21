import { useInvalidate, usePermissions, useWrite } from "@/lib/hooks";
import { useT } from "@/lib/i18n";
import { UsableResource } from "@/resources";
import { LabelledSwitch } from "mogh_ui";
import { notifications } from "@mantine/notifications";
import { Types } from "komodo_client";

export default function TemplateSwitch({
  type,
  id,
  resource,
}: {
  type: UsableResource;
  id: string;
  resource: Types.ResourceListItem<unknown> | undefined;
}) {
  const t = useT();
  const inv = useInvalidate();
  const { canWrite } = usePermissions({ type, id });
  const { mutate, isPending } = useWrite("UpdateResourceMeta", {
    onSuccess: () => {
      inv([`List${type}s`], [`Get${type}`]);
      notifications.show({
        message: t("Updated is template on {type} {name}", {
          type: t(type),
          name: resource?.name ?? "",
        }),
        color: "green",
      });
    },
  });
  return (
    <LabelledSwitch
      label={t("Template")}
      checked={resource?.template}
      // It looked toggleable and silently did nothing without Write.
      disabled={!canWrite || isPending}
      onCheckedChange={(template) =>
        resource && mutate({ target: { type, id }, template })
      }
    />
  );
}
