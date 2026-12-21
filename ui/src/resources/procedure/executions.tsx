import {
  useExecute,
  useInvalidateActionStateAfter,
  useIsCancelling,
  useRead,
} from "@/lib/hooks";
import { useProcedure } from ".";
import { RunWithCancel } from "@/components/runnable";
import { Types } from "komodo_client";
import { useT } from "@/lib/i18n";

export function RunProcedure({ id }: { id: string }) {
  const t = useT();
  const running = useRead(
    "GetProcedureActionState",
    { procedure: id },
    { refetchInterval: 5_000 },
  ).data?.running;
  const { mutateAsync: run, isPending: runPending } = useExecute(
    "RunProcedure",
    useInvalidateActionStateAfter("GetProcedureActionState"),
  );
  const { mutateAsync: cancel, isPending: cancelPending } = useExecute(
    "CancelProcedure",
    useInvalidateActionStateAfter("GetProcedureActionState"),
  );
  const procedure = useProcedure(id);
  const cancelling = useIsCancelling(
    { type: "Procedure", id },
    Types.Operation.RunProcedure,
    Types.Operation.CancelProcedure,
  );

  if (!procedure) {
    return null;
  }

  return (
    <RunWithCancel
      name={procedure.name}
      label={t("Run Procedure")}
      running={!!running}
      onRun={() => run({ procedure: id })}
      onCancel={() => cancel({ procedure: id })}
      runPending={runPending}
      cancelPending={cancelPending || cancelling}
    />
  );
}
