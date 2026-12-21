import { filterBySplit } from "mogh_ui";
import { ICONS } from "@/lib/icons";
import { useT } from "@/lib/i18n";
import { DataTable, SortableHeader } from "mogh_ui";
import { Section, SectionProps } from "mogh_ui";
import { ShowHideButton } from "mogh_ui";
import { Group } from "@mantine/core";
import { Types } from "komodo_client";
import SwarmResourceLink from "./link";
import { SearchInput } from "mogh_ui";

export interface SwarmServicesSectionProps extends SectionProps {
  id: string;
  services: Types.SwarmServiceListItem[];
  show?: boolean;
  setShow?: (show: boolean) => void;
  _search: [string, (search: string) => void];
}

export default function SwarmServicesSection({
  id,
  services,
  show = true,
  setShow,
  titleOther,
  _search,
  ...sectionProps
}: SwarmServicesSectionProps) {
  const t = useT();
  const filtered = filterBySplit(
    services,
    _search[0],
    (service) => service.Name ?? service.ID ?? "Unknown",
  );

  return (
    <Section
      titleOther={titleOther}
      title={!titleOther ? t("Services") : undefined}
      icon={!titleOther ? <ICONS.SwarmService size="1.3rem" /> : undefined}
      actions={
        _search || setShow ? (
          <Group wrap="nowrap">
            {_search && (
              <SearchInput value={_search[0]} onSearch={_search[1]} />
            )}
            {setShow && <ShowHideButton show={show} setShow={setShow} />}
          </Group>
        ) : undefined
      }
      {...sectionProps}
    >
      {show && (
        <DataTable
          tableKey="swarm-services"
          data={filtered}
          columns={[
            {
              accessorKey: "Name",
              header: ({ column }) => (
                <SortableHeader column={column} title={t("Name")} />
              ),
              cell: ({ row }) => (
                <SwarmResourceLink
                  type="Service"
                  swarmId={id}
                  resourceId={row.original.Name}
                  name={row.original.Name}
                />
              ),
            },
            {
              accessorKey: "ID",
              header: ({ column }) => (
                <SortableHeader column={column} title={t("ID")} />
              ),
              cell: ({ row }) => row.original.ID ?? t("Unknown"),
            },
            {
              accessorKey: "UpdatedAt",
              header: ({ column }) => (
                <SortableHeader column={column} title={t("Updated")} />
              ),
              cell: ({ row }) =>
                row.original.UpdatedAt
                  ? new Date(row.original.UpdatedAt).toLocaleString()
                  : t("Unknown"),
            },
            {
              accessorKey: "CreatedAt",
              header: ({ column }) => (
                <SortableHeader column={column} title={t("Created")} />
              ),
              cell: ({ row }) =>
                row.original.CreatedAt
                  ? new Date(row.original.CreatedAt).toLocaleString()
                  : t("Unknown"),
            },
          ]}
        />
      )}
    </Section>
  );
}
