import ExportToml from "@/components/export-toml";
import { useRead } from "@/lib/hooks";
import { filterBySplit } from "mogh_ui";
import { ICONS } from "@/lib/icons";
import { DataTable } from "mogh_ui";
import { Section } from "mogh_ui";
import { Group } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import DeleteUserGroup from "../../../components/user/delete-group";
import NewUserGroup from "./new-group";
import { SearchInput } from "mogh_ui";
import { useT } from "@/lib/i18n";

export default function SettingsUserGroups({
  search,
  setSearch,
}: {
  search: string;
  setSearch: (search: string) => void;
}) {
  const t = useT();
  const nav = useNavigate();
  const groups = useRead("ListUserGroups", {}).data;
  const filtered = filterBySplit(groups, search, (group) => group.name);
  return (
    <Section title={t("User Groups")} icon={<ICONS.Users size="1.3rem" />}>
      <Group>
        <NewUserGroup />
        <SearchInput value={search} onSearch={setSearch} />
        <ExportToml userGroups={groups?.flatMap((g) => g._id?.$oid ?? [])} />
      </Group>
      <DataTable
        tableKey="user-groups"
        data={filtered}
        columns={[
          { header: t("Name"), accessorKey: "name" },
          {
            header: t("Members"),
            accessorFn: (group) =>
              group.everyone ? t("Everyone") : (group.users ?? []).length,
          },
          {
            header: t("Delete"),
            cell: ({ row: { original: group } }) => (
              <DeleteUserGroup group={group} />
            ),
          },
        ]}
        onRowClick={(group) => nav(`/user-groups/${group._id!.$oid}`)}
      />
    </Section>
  );
}
