import { alertLevelIntention } from "@/lib/color";
import { useT } from "@/lib/i18n";
import { StatusBadge } from "mogh_ui";
import { Types } from "komodo_client";

export default function AlertLevel({
  level,
}: {
  level: Types.SeverityLevel | undefined;
}) {
  const t = useT();
  if (!level) return null;
  return <StatusBadge text={t(level)} intent={alertLevelIntention(level)} />;
}
