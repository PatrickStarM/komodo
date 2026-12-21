import TabsView, { ViewTab } from "@/components/tabs-view";
import { usePermissions } from "@/lib/hooks";
import { ColorIntention } from "mogh_ui";
import { Types } from "komodo_client";
import { useState } from "react";
import SwarmNodeTasksSection from "./tasks";
import { ICONS } from "@/lib/icons";
import InspectSection from "@/components/inspect-section";
import { useT } from "@/lib/i18n";

type SwarmNodeTabsView = "Tasks" | "Inspect";

export interface SwarmNodeTabsProps {
  swarm: Types.SwarmListItem;
  _node: string;
  nodeId: string;
  intent: ColorIntention;
}

export default function SwarmNodeTabs({
  swarm,
  _node,
  nodeId,
  intent,
}: SwarmNodeTabsProps) {
  const t = useT();
  const { specificInspect } = usePermissions({
    type: "Swarm",
    id: swarm.id,
  });
  const _search = useState("");

  const tabs: ViewTab<SwarmNodeTabsView>[] = [
    {
      value: "Tasks",
      label: t("Tasks"),
      icon: ICONS.SwarmTask,
      render: (selector) => (
        <SwarmNodeTasksSection
          id={swarm.id}
          nodeId={nodeId}
          titleOther={selector}
          _search={_search}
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
            type: "InspectSwarmNode",
            params: { swarm: swarm.id, node: _node },
          }}
          titleOther={selector}
        />
      ),
    },
  ];

  return (
    <TabsView kind="swarm-node" tabs={tabs} fallback="Tasks" color={intent} />
  );
}
