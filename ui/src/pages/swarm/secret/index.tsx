import RemoveSwarmResource from "@/components/swarm/remove";
import { useRead, useSetTitle } from "@/lib/hooks";
import ResourceSubPage from "@/resources/sub-page";
import { useSwarm } from "@/resources/swarm";
import { ICONS } from "@/lib/icons";
import { PageGuard } from "mogh_ui";
import { Badge } from "@mantine/core";
import { useParams } from "react-router-dom";
import SwarmSecretTabs from "./tabs";
import { useT } from "@/lib/i18n";

export default function SwarmSecret() {
  const t = useT();
  const { id: swarmId, secret: __secret } = useParams() as {
    id: string;
    secret: string;
  };
  // React Router decodes params: decoding again threw on a "%".
  const _secret = __secret;
  const swarm = useSwarm(swarmId);
  // The list only needs Read on the Swarm, Inspect is for the Inspect tab.
  const {
    data: secrets,
    isPending,
    isError,
  } = useRead("ListSwarmSecrets", { swarm: swarmId });
  const secret = secrets?.find(
    (secret) => secret.ID === _secret || secret.Name === _secret,
  );
  const inUse = secret?.InUse;
  useSetTitle(
    `${swarm?.name} | ${t("Secret")} | ${secret?.Name ?? t("Unknown")}`,
  );

  const intent = inUse ? "Good" : "Critical";

  return (
    <PageGuard
      isPending={isPending}
      error={
        isError
          ? t("Failed to list swarm secrets.")
          : !secret
            ? t("No swarm secret found with given name: {name}", {
                name: _secret,
              })
            : undefined
      }
    >
      <ResourceSubPage
        entityTypeName={t("Swarm Secret")}
        parentType="Swarm"
        parentId={swarmId}
        name={secret?.Name}
        icon={ICONS.SwarmSecret}
        intent={intent}
        state={
          !inUse && (
            <Badge variant="filled" color="red">
              {t("Unused")}
            </Badge>
          )
        }
        executions={
          secret?.ID && (
            <RemoveSwarmResource
              swarmId={swarmId}
              type="Secret"
              resourceId={secret.ID}
              resourceName={secret.Name}
              disabled={inUse}
            />
          )
        }
      >
        {swarm && (
          <SwarmSecretTabs swarm={swarm} secret={_secret} intent={intent} />
        )}
      </ResourceSubPage>
    </PageGuard>
  );
}
