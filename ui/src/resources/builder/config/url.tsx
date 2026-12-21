import {
  useRead,
  useWrite,
  useLocalDraft,
  useConfigCanWrite,
} from "@/lib/hooks";
import { Config } from "mogh_ui";
import { Types } from "komodo_client";
import { useT } from "@/lib/i18n";

export default function UrlBuilderConfig({ id }: { id: string }) {
  const t = useT();
  const canWrite = useConfigCanWrite({ type: "Builder", id });
  const config = useRead("GetBuilder", { builder: id }).data?.config;

  const [update, setUpdate] = useLocalDraft<Partial<Types.UrlBuilderConfig>>({
    key: `url-builder-${id}-update-v1`,
    defaultValue: {},
    readOnly: !canWrite,
  });
  const { mutateAsync } = useWrite("UpdateBuilder");

  if (!config) return null;

  // `canWrite` includes `ui_write_disabled` (also for admins).
  const disabled = !canWrite;
  const params = config.params as Types.UrlBuilderConfig;
  const address = update.address ?? params.address;
  const tls_address = !!address && !address.startsWith("ws://");

  return (
    <Config
      disabled={disabled}
      original={params}
      update={update}
      setUpdate={setUpdate}
      onSave={async () => {
        await mutateAsync({ id, config: { type: "Url", params: update } });
      }}
      groups={{
        "": [
          {
            label: t("General"),
            labelHidden: true,
            fields: {
              address: {
                description: t("The address of the Periphery agent"),
                placeholder: "wss://periphery:8120",
              },
            },
          },
          {
            label: t("Connection"),
            labelHidden: true,
            fields: {
              periphery_public_key: {
                label: t("Periphery Public Key"),
                description: t(
                  "If provided, the associated private key must be set as Periphery 'private_key'. For Periphery -> Core connection, either this or using 'periphery_public_keys' in Core config is required for Periphery to be able to connect.",
                ),
                placeholder: t("custom-public-key"),
              },
              insecure_tls: {
                hidden: !tls_address,
                description: t("Skip Periphery TLS certificate validation."),
              },
            },
          },
        ],
      }}
    />
  );
}
