import { useParams } from "react-router-dom";
import { swarmNodeStateIntention } from "@/lib/color";
import { useRead, useSetTitle } from "@/lib/hooks";
import { useSwarm } from "@/resources/swarm";
import { ICONS } from "@/lib/icons";
import RemoveSwarmResource from "@/components/swarm/remove";
import ResourceSubPage from "@/resources/sub-page";
import SwarmNodeTabs from "./tabs";
import { PageGuard } from "mogh_ui";
import UpdateSwarmNodes from "@/resources/swarm/docker/nodes/update";
import { swarmNodeLabels } from "@/lib/swarm-nodes";
import { useT } from "@/lib/i18n";

export default function SwarmNode() {
  const t = useT();
  const { id: swarmId, node: __node } = useParams() as {
    id: string;
    node: string;
  };
  // React Router decodes params: decoding again threw on a "%".
  const _node = __node;
  const swarm = useSwarm(swarmId);
  // The list only needs Read on the Swarm, Inspect is for the Inspect tab.
  const {
    data: nodes,
    isPending,
    isError,
  } = useRead("ListSwarmNodes", { swarm: swarmId });
  const node =
    nodes?.find((node) => node.ID === _node || node.Hostname === _node) ??
    // Accept short ids too
    nodes?.find((node) => _node && node.ID?.startsWith(_node));
  const state = node?.State;
  useSetTitle(
    `${swarm?.name} | ${t("Node")} | ${node?.Hostname ?? t("Unknown")}`,
  );

  const intent = swarmNodeStateIntention(state);

  return (
    <PageGuard
      isPending={isPending}
      error={
        isError
          ? t("Failed to list swarm nodes.")
          : !node
            ? t("No swarm node found with given id: {id}", { id: _node })
            : undefined
      }
    >
      <ResourceSubPage
        entityTypeName={t("Swarm Node")}
        parentType="Swarm"
        parentId={swarmId}
        name={node?.Hostname}
        icon={ICONS.SwarmNode}
        intent={intent}
        state={state ? t(state) : undefined}
        status={node?.Role ? t(node.Role) : undefined}
        executions={
          node?.ID && (
            <>
              <UpdateSwarmNodes
                swarm={swarmId}
                // By id: a hostname can name two nodes (a rejoined one).
                nodes={[node.ID]}
                labels={swarmNodeLabels(nodes ?? [], [node.ID])}
              />
              <RemoveSwarmResource
                swarmId={swarmId}
                type="Node"
                resourceId={node.ID}
                resourceName={node.Hostname}
              />
            </>
          )
        }
      >
        {swarm && node?.ID && (
          <SwarmNodeTabs
            swarm={swarm}
            _node={_node}
            nodeId={node.ID}
            intent={intent}
          />
        )}
      </ResourceSubPage>
    </PageGuard>
  );
}
