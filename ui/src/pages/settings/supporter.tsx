import { useSetTitle } from "@/lib/hooks";
import { SupporterKeyConfig } from "mogh_ui";
import { useT } from "@/lib/i18n";

/**
 * The Mogh supporter key of this instance, which shows the badge in
 * the topbar. Set here by super admins over the supporter api and
 * kept on the database, encrypted: it is no config setting.
 */
export default function SettingsSupporter() {
  const t = useT();
  useSetTitle(t("Supporter"));
  return <SupporterKeyConfig titleFz="h2" />;
}
