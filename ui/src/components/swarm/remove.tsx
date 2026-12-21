import {
  requestErrorMessage,
  useExecute,
  usePermissions,
  waitForUpdate,
} from "@/lib/hooks";
import { ICONS } from "@/lib/icons";
import { useT } from "@/lib/i18n";
import { useNavigate } from "react-router-dom";
import { notifications } from "@mantine/notifications";
import { useEffect, useRef, useState } from "react";
import ConfirmModalWithDisable from "@/components/confirm-modal-with-disable";

export type RemovableSwarmResourceType =
  | "Node"
  | "Stack"
  | "Service"
  | "Config"
  | "Secret";

export interface RemoveSwarmResourceProps {
  swarmId: string;
  type: RemovableSwarmResourceType;
  resourceId: string;
  resourceName?: string;
  disabled?: boolean;
}

export default function RemoveSwarmResource({
  swarmId,
  type,
  resourceId,
  resourceName,
  disabled,
}: RemoveSwarmResourceProps) {
  const t = useT();
  const nav = useNavigate();
  const { canExecute } = usePermissions({ type: "Swarm", id: swarmId });
  const { mutateAsync: remove, isPending } = useExecute(`RemoveSwarm${type}s`);
  const [waiting, setWaiting] = useState(false);
  // Only leave the page if it is still shown once the removal is done.
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const onConfirm = async () => {
    const update = await remove(removeParams(type, swarmId, resourceId));
    // The removal runs after this answers.
    setWaiting(true);
    try {
      const done = await waitForUpdate(update);
      if (done.success) {
        if (mounted.current) nav("/swarms/" + swarmId);
      } else {
        notifications.show({
          message: t(
            "Failed to remove the Swarm {type}, see the Update for details.",
            { type },
          ),
          color: "red",
        });
      }
    } catch (e) {
      notifications.show({
        message: t("Failed to follow the removal: {error}", {
          error: requestErrorMessage(e),
        }),
        color: "red",
      });
    } finally {
      setWaiting(false);
    }
  };

  return (
    <ConfirmModalWithDisable
      confirmText={resourceName ?? resourceId}
      targetProps={{ variant: "filled", color: "red" }}
      icon={<ICONS.Delete size="1rem" />}
      disabled={disabled || !canExecute || isPending || waiting}
      loading={isPending || waiting}
      onConfirm={onConfirm}
    >
      {t("Remove")}
    </ConfirmModalWithDisable>
  );
}

/** The `RemoveSwarm<Type>s` params removing the one resource. */
function removeParams(
  type: RemovableSwarmResourceType,
  swarm: string,
  id: string,
) {
  switch (type) {
    case "Node":
      return { swarm, nodes: [id] };
    case "Stack":
      return { swarm, stacks: [id], detach: false };
    case "Service":
      return { swarm, services: [id] };
    case "Config":
      return { swarm, configs: [id] };
    case "Secret":
      return { swarm, secrets: [id] };
  }
}
