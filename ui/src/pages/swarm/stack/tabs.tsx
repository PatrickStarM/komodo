import TabsView, { ViewTab } from "@/components/tabs-view";
import { usePermissions } from "@/lib/hooks";
import { ICONS } from "@/lib/icons";
import { ColorIntention } from "mogh_ui";
import { Types } from "komodo_client";
import { useState } from "react";
import SwarmServicesSection from "@/components/swarm/services-section";
import SwarmTasksSection from "@/components/swarm/tasks-section";
import SwarmStackLogsSection from "./logs";
import InspectSection from "@/components/inspect-section";
import { useT } from "@/lib/i18n";

type SwarmStackTabsView = "Services" | "Tasks" | "Log" | "Inspect";

export interface SwarmStackTabsProps {
  swarm: Types.SwarmListItem;
  stack: Types.SwarmStack;
  intent: ColorIntention;
}

export default function SwarmStackTabs({
  swarm,
  stack,
  intent,
}: SwarmStackTabsProps) {
  const t = useT();
  const _search = useState("");
  const { specificInspect, specificLogs } = usePermissions({
    type: "Swarm",
    id: swarm.id,
  });

  const tabs: ViewTab<SwarmStackTabsView>[] = [
    {
      value: "Services",
      label: t("Services"),
      icon: ICONS.SwarmService,
      render: (selector) => (
        <SwarmServicesSection
          id={swarm.id}
          services={stack.Services}
          titleOther={selector}
          _search={_search}
        />
      ),
    },
    {
      value: "Tasks",
      label: t("Tasks"),
      icon: ICONS.SwarmTask,
      render: (selector) => (
        <SwarmTasksSection
          id={swarm.id}
          tasks={stack.Tasks}
          titleOther={selector}
          _search={_search}
        />
      ),
    },
    {
      value: "Log",
      label: t("Log"),
      icon: ICONS.Log,
      disabled: !specificLogs,
      render: (selector) => (
        <SwarmStackLogsSection
          swarmId={swarm.id}
          stack={stack}
          disabled={!specificLogs}
          titleOther={selector}
        />
      ),
    },
    {
      value: "Inspect",
      label: t("Inspect"),
      icon: ICONS.Inspect,
      disabled: !specificInspect,
      render: (selector) => (
        <InspectSection
          request={{
            type: "InspectSwarmStack",
            params: { swarm: swarm.id, stack: stack.Name },
          }}
          titleOther={selector}
        />
      ),
    },
  ];

  return (
    <TabsView
      kind="swarm-stack"
      tabs={tabs}
      fallback="Services"
      color={intent}
    />
  );
}
