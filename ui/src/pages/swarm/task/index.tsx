import SwarmResourceLink from "@/components/swarm/link";
import { swarmTaskStateIntention } from "@/lib/color";
import { useRead, useSetTitle } from "@/lib/hooks";
import ResourceSubPage from "@/resources/sub-page";
import { useSwarm } from "@/resources/swarm";
import { ICONS } from "@/lib/icons";
import { PageGuard } from "mogh_ui";
import { useParams } from "react-router-dom";
import SwarmTaskTabs from "./tabs";
import { useT } from "@/lib/i18n";

export default function SwarmTask() {
  const t = useT();
  const { id: swarmId, task: __task } = useParams() as {
    id: string;
    task: string;
  };
  // React Router decodes params: decoding again threw on a "%".
  const _task = __task;
  const swarm = useSwarm(swarmId);
  const {
    data: tasks,
    isPending,
    isError,
  } = useRead("ListSwarmTasks", {
    swarm: swarmId,
  });
  const task = tasks?.find(
    (task) =>
      _task &&
      // Better to match on start to accept short ids too
      task.ID?.startsWith(_task),
  );
  const node = useRead("ListSwarmNodes", { swarm: swarmId }).data?.find(
    (node) => node.ID === task?.NodeID,
  );
  const service = useRead("ListSwarmServices", { swarm: swarmId }).data?.find(
    (service) => service.ID === task?.ServiceID,
  );
  useSetTitle(
    `${swarm?.name} | ${t("Task")} | ${task?.ID ?? t("Unknown")}`,
  );

  const intent = swarmTaskStateIntention(task?.State, task?.DesiredState);

  return (
    <PageGuard
      isPending={isPending}
      error={
        isError
          ? t("Failed to inspect swarm task.")
          : !task
            ? t("No swarm task found with given id: {id}", { id: _task })
            : undefined
      }
    >
      <ResourceSubPage
        entityTypeName={t("Swarm Task")}
        parentType="Swarm"
        parentId={swarmId}
        name={service?.Name}
        icon={ICONS.SwarmTask}
        intent={intent}
        state={task?.State ? t(task.State) : undefined}
        status={t("Desired: {state}", {
          state: task?.DesiredState ? t(task.DesiredState) : "",
        })}
        info={
          <>
            <SwarmResourceLink
              type="Node"
              swarmId={swarmId}
              resourceId={node?.ID}
              name={node?.Hostname}
            />
            <SwarmResourceLink
              type="Service"
              swarmId={swarmId}
              resourceId={service?.ID}
              name={service?.Name}
            />
            {task?.Configs.map((config) => (
              <SwarmResourceLink
                key={config}
                type="Config"
                swarmId={swarmId}
                resourceId={config}
                name={config}
              />
            ))}
            {task?.Secrets.map((secret) => (
              <SwarmResourceLink
                key={secret}
                type="Secret"
                swarmId={swarmId}
                resourceId={secret}
                name={secret}
              />
            ))}
          </>
        }
      >
        {swarm && <SwarmTaskTabs swarm={swarm} task={_task} intent={intent} />}
      </ResourceSubPage>
    </PageGuard>
  );
}
