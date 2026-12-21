import ResourceDataTable from "@/resources/data-table";
import { SortableHeader } from "mogh_ui";
import { BoxProps } from "@mantine/core";
import { Types } from "komodo_client";
import ResourceLink from "@/resources/link";
import TableTags from "@/components/tags/table";
import BuilderInstanceType from "./instance-type";
import { useT } from "@/lib/i18n";

const SORT_KEYS = ["Name", "Provider", "InstanceType"];

export default function BuilderTable({
  resources,
  onServerSort,
  ...boxProps
}: {
  resources: Types.BuilderListItem[];
  /** When provided, sorting is handled server side,
   * and sort updates are passed to this callback. */
  onServerSort?: (sort: { sort_by?: string; sort_desc?: boolean }) => void;
} & BoxProps) {
  const t = useT();
  return (
    <ResourceDataTable
      {...boxProps}
      type="Builder"
      sortKeys={SORT_KEYS}
      onServerSort={onServerSort}
      tableKey="builders"
      resources={resources}
      columns={[
        {
          id: "Name",
          accessorKey: "name",
          header: ({ column }) => (
            <SortableHeader column={column} title={t("Name")} />
          ),
          cell: ({ row }) => (
            <ResourceLink type="Builder" id={row.original.id} />
          ),
        },
        {
          id: "Provider",
          accessorKey: "info.builder_type",
          header: ({ column }) => (
            <SortableHeader column={column} title={t("Provider")} />
          ),
        },
        {
          id: "InstanceType",
          accessorKey: "info.instance_type",
          header: ({ column }) => (
            <SortableHeader column={column} title={t("Instance Type")} />
          ),
          cell: ({ row }) => <BuilderInstanceType id={row.original.id} />,
        },
        {
          header: t("Tags"),
          cell: ({ row }) => <TableTags tagIds={row.original.tags} />,
        },
      ]}
    />
  );
}
