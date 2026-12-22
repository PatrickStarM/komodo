import Tags from "@/components/tags";
import TagSelector from "@/components/tags/selector";
import { useInvalidate, useRead, useSetTitle, useWrite } from "@/lib/hooks";
import ResourceSelector from "@/resources/selector";
import { ICONS } from "@/lib/icons";
import {
  DataTable,
  DataTableFeatures,
  fmtDateWithMinutes,
  PostQuantumStatus,
  SortableHeader,
} from "mogh_ui";
import { Badge, Group, Switch, TextInput, useMatches } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { ColumnDef } from "@tanstack/react-table";
import { Types } from "komodo_client";
import { useMemo } from "react";
import DeleteOnboardingKey from "./delete";
import { Section } from "mogh_ui";
import NewOnboardingKey from "./new";
import { useT } from "@/lib/i18n";

export default function SettingsOnboardingKeys() {
  const t = useT();
  useSetTitle(t("Onboard"));
  const { data } = useRead("ListOnboardingKeys", {});
  const keys = data ?? [];
  const invalidate = useInvalidate();
  const { mutate } = useWrite("UpdateOnboardingKey", {
    onSuccess: () => {
      invalidate(["ListOnboardingKeys"]);
      notifications.show({
        message: t("Updated onboarding key"),
        color: "green",
      });
    },
  });
  const expiresSize = useMatches({
    base: "sm",
    xl: "md",
  });
  const columns: (
    | ColumnDef<DataTableFeatures, Types.OnboardingKey, unknown>
    | false
    | undefined
  )[] = useMemo(
    () => [
      {
        accessorKey: "name",
        header: ({ column }) => (
          <SortableHeader column={column} title={t("Name")} />
        ),
        cell: ({ row }) => (
          <TextInput
            defaultValue={row.original.name}
            onBlur={(e) =>
              e.target.value != row.original.name &&
              mutate({
                public_key: row.original.public_key,
                name: e.target.value,
              })
            }
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
            miw={200}
          />
        ),
      },
      {
        accessorKey: "copy_server",
        header: t("Template"),
        cell: ({ row }) => (
          <ResourceSelector
            type="Server"
            selected={row.original.copy_server}
            templates={Types.TemplatesQueryBehavior.Include}
            onSelect={(copy_server) =>
              mutate({ public_key: row.original.public_key, copy_server })
            }
          />
        ),
      },
      {
        accessorKey: "tags",
        header: t("Tags"),
        cell: ({ row }) => (
          <OnboardingKeyTags onboardingKey={row.original} mutate={mutate} />
        ),
      },
      {
        accessorKey: "privileged",
        header: ({ column }) => (
          <SortableHeader
            column={column}
            title={t("Privileged")}
            description={t(
              "Allow the onboarding key to update an existing Server's public key and configuration to enable the connection.",
            )}
          />
        ),
        cell: ({ row }) => (
          <Switch
            checked={row.original.privileged}
            onChange={(e) =>
              mutate({
                public_key: row.original.public_key,
                privileged: e.target.checked,
              })
            }
          />
        ),
      },
      {
        accessorKey: "post_quantum",
        // Never wrapped at its hyphen: the header's line clamp would cut
        // it to "Post-…" in a crowded table.
        header: () => (
          <span style={{ whiteSpace: "nowrap" }}>{t("Post-Quantum")}</span>
        ),
        enableSorting: false,
        cell: ({ row }) => (
          <PostQuantumKey fingerprint={row.original.post_quantum} />
        ),
      },
      {
        accessorKey: "create_builder",
        header: ({ column }) => (
          <SortableHeader column={column} title={t("Create Builder")} />
        ),
        cell: ({ row }) => (
          <Switch
            checked={row.original.create_builder}
            onChange={(e) =>
              mutate({
                public_key: row.original.public_key,
                create_builder: e.target.checked,
              })
            }
          />
        ),
      },
      {
        accessorKey: "enabled",
        header: ({ column }) => (
          <SortableHeader column={column} title={t("Enabled")} />
        ),
        cell: ({
          row: {
            original: { public_key, expires, enabled },
          },
        }) => (
          <Switch
            checked={expires && expires <= Date.now() ? false : enabled}
            onChange={(e) => mutate({ public_key, enabled: e.target.checked })}
            disabled={!!expires && expires <= Date.now()}
          />
        ),
      },
      {
        accessorKey: "expires",
        header: ({ column }) => (
          <SortableHeader column={column} title={t("Expires")} />
        ),
        cell: ({
          row: {
            original: { expires },
          },
        }) => (
          <Badge
            color={expires && expires <= Date.now() ? "red" : "accent"}
            fz="sm"
            p="sm"
            size={expiresSize}
          >
            {expires
              ? fmtDateWithMinutes(new Date(expires))
              : t("Never expires")}
          </Badge>
        ),
      },
      {
        accessorKey: "public_key",
        header: t("Delete"),
        cell: ({ row }) => (
          <DeleteOnboardingKey publicKey={row.original.public_key} />
        ),
      },
    ],
    [mutate, expiresSize, t],
  );

  return (
    <Section
      title={t("Server Onboarding Keys")}
      icon={<ICONS.OnboardingKey size="1.2rem" />}
    >
      <Group>
        <NewOnboardingKey />
      </Group>
      <DataTable
        tableKey="server-onboarding-keys-v1"
        data={keys}
        columns={columns}
        getRowId={(key) => key.public_key}
      />
    </Section>
  );
}

/**
 * Whether an onboarding key has a post-quantum key (the fingerprint
 * Core keeps of it), and what that means on hover.
 */
function PostQuantumKey({ fingerprint }: { fingerprint?: string }) {
  const t = useT();
  return (
    <PostQuantumStatus
      fingerprint={fingerprint}
      tooltip={
        fingerprint
          ? t(
              "Has a post-quantum key (ML-DSA-65, fingerprint {fingerprint}). Periphery proves both to onboard, which takes Periphery v2.4 or later.",
              { fingerprint },
            )
          : t(
              "Has no post-quantum key: the X25519 key alone onboards. If privileged, it doesn't change the public key of a Server which has a post-quantum key saved.",
            )
      }
    >
      {fingerprint ? t("Yes") : t("No")}
    </PostQuantumStatus>
  );
}

function OnboardingKeyTags({
  onboardingKey,
  mutate,
}: {
  onboardingKey: Types.OnboardingKey;
  mutate: (params: Types.UpdateOnboardingKey) => void;
}) {
  const t = useT();
  const tags = useRead("ListTags", {}).data;
  const otherTags = tags?.filter(
    (tag) => !onboardingKey.tags?.includes(tag.name),
  );
  return (
    <Group wrap="nowrap" gap="sm">
      <TagSelector
        title={t("Select Tags")}
        tags={otherTags}
        onSelect={(tag) =>
          mutate({
            public_key: onboardingKey.public_key,
            tags: [...(onboardingKey.tags ?? []), tag],
          })
        }
        position="bottom-start"
        useName
        canCreate
      />

      <Tags
        tagIds={
          tags
            ?.filter((tag) => onboardingKey.tags?.includes(tag.name))
            .map((tag) => tag.name) ?? []
        }
        onBadgeClick={(toRemove) =>
          mutate({
            public_key: onboardingKey.public_key,
            tags: onboardingKey.tags?.filter((tagName) => tagName !== toRemove),
          })
        }
        icon={<ICONS.Remove size="1rem" />}
        fz="1rem"
        useName
      />
    </Group>
  );
}
