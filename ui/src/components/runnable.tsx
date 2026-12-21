// What an Action and a Procedure (the resources a user runs, with a
// schedule) share on their pages: written out in both before.

import ConfirmModalWithDisable from "@/components/confirm-modal-with-disable";
import { PieChartItem } from "@/components/dashboard-summary";
import { ICONS } from "@/lib/icons";
import { translate, useT } from "@/lib/i18n";
import { Group, Text } from "@mantine/core";
import { Clock } from "lucide-react";
import { ConfirmButton } from "mogh_ui";

/** The dashboard pie of the Actions / Procedures summary. */
export function runnableSummaryData(
  summary:
    | { ok: number; running: number; failed: number; unknown: number }
    | undefined,
): PieChartItem[] {
  return [
    { title: translate("Ok"), intention: "Good", value: summary?.ok ?? 0 },
    {
      title: translate("Running"),
      intention: "Warning",
      value: summary?.running ?? 0,
    },
    {
      title: translate("Failed"),
      intention: "Critical",
      value: summary?.failed ?? 0,
    },
    {
      title: translate("Unknown"),
      intention: "Unknown",
      value: summary?.unknown ?? 0,
    },
  ];
}

/** "Next Run: <time>" of a scheduled Action / Procedure. */
export function NextScheduledRun({ nextRun }: { nextRun: number | undefined }) {
  const t = useT();
  return (
    <Group gap="xs">
      <Clock size="1rem" />
      {t("Next Run:")}
      <Text fw="bold">
        {nextRun ? new Date(nextRun).toLocaleString() : t("Not Scheduled")}
      </Text>
    </Group>
  );
}

/**
 * Run (confirmed by typing the name), or Cancel Run while one runs.
 */
export function RunWithCancel({
  name,
  label,
  running,
  onRun,
  onCancel,
  runPending,
  cancelPending,
}: {
  name: string;
  /** eg. "Run Action". */
  label: string;
  running: boolean;
  onRun: () => Promise<unknown>;
  onCancel: () => void;
  runPending: boolean;
  /** Cancelling, or a Cancel already in progress. */
  cancelPending: boolean;
}) {
  const t = useT();
  if (running) {
    return (
      <ConfirmButton
        variant="filled"
        color="red"
        icon={<ICONS.Cancel size="1rem" />}
        onClick={onCancel}
        loading={cancelPending}
      >
        {t("Cancel Run")}
      </ConfirmButton>
    );
  }
  return (
    <ConfirmModalWithDisable
      icon={<ICONS.Run size="1rem" />}
      confirmText={name}
      onConfirm={onRun}
      loading={runPending}
    >
      {label}
    </ConfirmModalWithDisable>
  );
}
