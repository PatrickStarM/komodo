import { useExecute, usePermissions, useRead } from "@/lib/hooks";
import { multiSelectStyles } from "@/lib/utils";
import {
  Button,
  Group,
  Loader,
  Modal,
  Select,
  SimpleGrid,
  Stack,
  TagsInput,
  Text,
  useMatches,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useMemo, useState } from "react";
import { Types } from "komodo_client";
import { ICONS } from "@/lib/icons";
import { LabelsGroup } from "mogh_ui";
import { useT } from "@/lib/i18n";

export interface UpdateSwarmNodeProps {
  swarm: string;
  /** The node ids. */
  nodes: string[];
  /** How the nodes are named for people (hostnames). */
  labels: string[];
}

export default function UpdateSwarmNodes({
  swarm,
  nodes,
  labels,
}: UpdateSwarmNodeProps) {
  const t = useT();
  const [opened, { open, close }] = useDisclosure();
  const { canExecute } = usePermissions({ type: "Swarm", id: swarm });
  const { data: inspect, isPending } = useRead(
    "InspectSwarmNode",
    { swarm, node: nodes[0] },
    { enabled: opened && nodes.length === 1 },
  );

  const currentLabels = useMemo(() => {
    const labels = inspect?.Spec?.Labels ?? {};
    return Object.entries(labels).sort();
  }, [inspect]);

  const currentRole = inspect?.Spec?.Role ?? "";
  const currentAvailability = inspect?.Spec?.Availability ?? "";

  const [role, setRole] = useState<string | null>(null);
  const [availability, setAvailability] = useState<string | null>(null);
  const [labelsToAdd, setLabelsToAdd] = useState<string[]>([]);
  const [labelsToRemove, setLabelsToRemove] = useState<string[]>([]);

  const { mutate: update, isPending: updatePending } = useExecute(
    "UpdateSwarmNode",
    {
      onSuccess: () => {
        close();
        resetForm();
      },
    },
  );

  const resetForm = () => {
    setRole(null);
    setAvailability(null);
    setLabelsToAdd([]);
    setLabelsToRemove([]);
  };

  const onSubmit = () => {
    for (const node of nodes) {
      update({
        swarm,
        node,
        role: role ? (role as Types.NodeSpecRoleEnum) : undefined,
        availability: availability
          ? (availability as Types.NodeSpecAvailabilityEnum)
          : undefined,
        label_add: labelsToAdd.length > 0 ? labelsToAdd : undefined,
        label_rm: labelsToRemove.length > 0 ? labelsToRemove : undefined,
      });
    }
  };

  const tagSpan = useMatches({ base: 1, sm: 2 });

  return (
    <>
      <Modal
        opened={opened}
        onClose={() => {
          close();
          resetForm();
        }}
        title={
          nodes.length === 1
            ? t("Update Node: {names}", { names: labels.join(", ") })
            : t("Update Nodes: {names}", { names: labels.join(", ") })
        }
        size="xl"
      >
        {nodes.length === 1 && isPending ? (
          <Group justify="center" p="xl">
            <Loader />
          </Group>
        ) : (
          <Stack>
            <SimpleGrid cols={{ base: 1, sm: 2 }}>
              <Select
                label={t("Role")}
                placeholder={
                  (nodes.length === 1 &&
                    currentRole &&
                    t("Current: {value}", { value: t(currentRole) })) ||
                  t("Select role")
                }
                data={[
                  { value: "worker", label: t("Worker") },
                  { value: "manager", label: t("Manager") },
                ]}
                value={role}
                onChange={setRole}
                clearable
              />

              <Select
                label={t("Availability")}
                placeholder={
                  (nodes.length === 1 &&
                    currentAvailability &&
                    t("Current: {value}", {
                      value: t(currentAvailability),
                    })) ||
                  t("Select availability")
                }
                data={[
                  { value: "active", label: t("Active") },
                  { value: "pause", label: t("Pause") },
                  { value: "drain", label: t("Drain") },
                ]}
                value={availability}
                onChange={setAvailability}
                clearable
              />

              <TagsInput
                label={t("Labels to Add. Press enter to add multiple.")}
                placeholder="key=value"
                value={labelsToAdd}
                onChange={setLabelsToAdd}
                styles={multiSelectStyles()}
              />

              <TagsInput
                label={t("Labels to Remove")}
                placeholder="key"
                data={currentLabels.map(([key]) => key)}
                value={labelsToRemove}
                onChange={setLabelsToRemove}
                styles={multiSelectStyles()}
              />

              {currentLabels.length > 0 && (
                <Stack gap="0.25rem" style={{ gridColumn: `span ${tagSpan}` }}>
                  <Text size="sm" fw={500}>
                    {t("Current Labels")}
                  </Text>
                  <LabelsGroup labels={currentLabels} />
                </Stack>
              )}
            </SimpleGrid>
            <Group justify="flex-end" mt="md">
              <Button
                variant="default"
                onClick={() => {
                  close();
                  resetForm();
                }}
              >
                {t("Cancel")}
              </Button>
              <Button onClick={onSubmit} loading={updatePending}>
                {t("Update")}
              </Button>
            </Group>
          </Stack>
        )}
      </Modal>

      <Button
        onClick={open}
        disabled={!nodes.length || !canExecute}
        rightSection={<ICONS.Edit size="1rem" />}
        justify="space-between"
        w={{ base: "100%", xs: 190 }}
      >
        {nodes.length === 1 ? t("Update Node") : t("Update Nodes")}
      </Button>
    </>
  );
}
