import ResourceDataTable from "@/resources/data-table";
import { Types } from "komodo_client";
import { SortableHeader } from "mogh_ui";
import { ActionComponents } from ".";
import TableTags from "@/components/tags/table";
import { BoxProps } from "@mantine/core";
import ResourceLink from "@/resources/link";
import { useT } from "@/lib/i18n";

const SORT_KEYS = ["Name", "State", "NextRun"];

export default function ActionTable({
  resources,
  onServerSort,
  ...boxProps
}: {
  resources: Types.ActionListItem[];
  /** When provided, sorting is handled server side,
   * and sort updates are passed to this callback. */
  onServerSort?: (sort: { sort_by?: string; sort_desc?: boolean }) => void;
} & BoxProps) {
  const t = useT();
  return (
    <ResourceDataTable
      {...boxProps}
      type="Action"
      sortKeys={SORT_KEYS}
      onServerSort={onServerSort}
      tableKey="actions-table"
      resources={resources}
      columns={[
        {
          id: "Name",
          accessorKey: "name",
          header: ({ column }) => (
            <SortableHeader column={column} title={t("Name")} />
          ),
          cell: ({ row }) => (
            <ResourceLink type="Action" id={row.original.id} />
          ),
        },
        {
          id: "State",
          accessorKey: "info.state",
          header: ({ column }) => (
            <SortableHeader column={column} title={t("State")} />
          ),
          cell: ({ row }) => <ActionComponents.State id={row.original.id} />,
        },
        {
          id: "NextRun",
          accessorKey: "info.next_scheduled_run",
          header: ({ column }) => (
            <SortableHeader column={column} title={t("Next Run")} />
          ),
          cell: ({ row }) =>
            row.original.info.next_scheduled_run
              ? new Date(row.original.info.next_scheduled_run).toLocaleString()
              : t("Not Scheduled"),
        },
        {
          header: t("Tags"),
          cell: ({ row }) => <TableTags tagIds={row.original.tags} />,
        },
      ]}
    />
  );
}
