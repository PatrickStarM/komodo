import StatusBadge from "@/components/status-badge";
import ResourceDataTable from "@/resources/data-table";
import { SortableHeader } from "mogh_ui";
import { Badge, BoxProps } from "@mantine/core";
import { Types } from "komodo_client";
import ResourceLink from "@/resources/link";
import TableTags from "@/components/tags/table";
import { useT } from "@/lib/i18n";

const SORT_KEYS = ["Name", "Type", "Enabled"];

export default function AlerterTable({
  resources,
  onServerSort,
  ...boxProps
}: {
  resources: Types.AlerterListItem[];
  /** When provided, sorting is handled server side,
   * and sort updates are passed to this callback. */
  onServerSort?: (sort: { sort_by?: string; sort_desc?: boolean }) => void;
} & BoxProps) {
  const t = useT();
  return (
    <ResourceDataTable
      {...boxProps}
      type="Alerter"
      sortKeys={SORT_KEYS}
      onServerSort={onServerSort}
      tableKey="alerters"
      resources={resources}
      columns={[
        {
          id: "Name",
          accessorKey: "name",
          header: ({ column }) => (
            <SortableHeader column={column} title={t("Name")} />
          ),
          cell: ({ row }) => (
            <ResourceLink type="Alerter" id={row.original.id} />
          ),
        },
        {
          id: "Type",
          accessorKey: "info.endpoint_type",
          header: ({ column }) => (
            <SortableHeader column={column} title={t("Type")} />
          ),
          cell: ({ row }) => (
            <Badge size="lg">{t(row.original.info.endpoint_type)}</Badge>
          ),
        },
        {
          id: "Enabled",
          accessorKey: "info.enabled",
          header: ({ column }) => (
            <SortableHeader column={column} title={t("Enabled")} />
          ),
          cell: ({ row }) => (
            <StatusBadge
              text={row.original.info.enabled ? t("Enabled") : t("Disabled")}
              intent={row.original.info.enabled ? "Good" : "Critical"}
            />
          ),
        },
        {
          header: t("Tags"),
          cell: ({ row }) => <TableTags tagIds={row.original.tags} />,
        },
      ]}
    />
  );
}
