import { useRead } from "@/lib/hooks";
import { deploymentContainerName, useDeployment } from ".";
import SwarmServiceTasksSection, {
  SwarmServiceTasksSectionProps,
} from "@/components/swarm/service-tasks-section";
import { useState } from "react";
import { Section } from "mogh_ui";
import { Text } from "@mantine/core";
import { useT } from "@/lib/i18n";

export interface DeploymentTasksSectionProps extends Omit<
  Omit<SwarmServiceTasksSectionProps, "id">,
  "serviceId"
> {
  deploymentId: string | undefined;
}

export default function DeploymentTasksSection({
  deploymentId,
  ...props
}: DeploymentTasksSectionProps) {
  const t = useT();
  const deployment = useDeployment(deploymentId);
  const swarmId = deployment?.info.swarm_id;
  const service = useRead(
    "ListSwarmServices",
    { swarm: swarmId! },
    { enabled: !!swarmId },
  ).data?.find(
    (service) => service.Name === deploymentContainerName(deployment),
  );
  const _search = useState("");

  if (!swarmId || !service) {
    return (
      <Section {...props}>
        <Text>
          {t("Did not find {type}", {
            type: !swarmId ? t("Swarm") : t("Swarm Service"),
          })}
        </Text>
      </Section>
    );
  }

  return (
    <SwarmServiceTasksSection
      id={swarmId}
      serviceId={service.ID}
      _search={_search}
      {...props}
    />
  );
}
