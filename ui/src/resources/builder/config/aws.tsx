import { MonacoEditor } from "@/components/monaco-editor";
import {
  useRead,
  useWrite,
  useLocalDraft,
  useConfigCanWrite,
} from "@/lib/hooks";
import { Config, ConfigList } from "mogh_ui";
import { Types } from "komodo_client";
import { useT } from "@/lib/i18n";

export default function AwsBuilderConfig({ id }: { id: string }) {
  const t = useT();
  const canWrite = useConfigCanWrite({ type: "Builder", id });
  const config = useRead("GetBuilder", { builder: id }).data?.config
    ?.params as Types.AwsBuilderConfig;
  const [update, setUpdate] = useLocalDraft<Partial<Types.AwsBuilderConfig>>({
    key: `aws-builder-${id}-update-v1`,
    defaultValue: {},
    readOnly: !canWrite,
  });
  const { mutateAsync } = useWrite("UpdateBuilder");
  if (!config) return null;

  // `canWrite` includes `ui_write_disabled` (also for admins).
  const disabled = !canWrite;

  return (
    <Config
      disabled={disabled}
      original={config}
      update={update}
      setUpdate={setUpdate}
      onSave={async () => {
        await mutateAsync({ id, config: { type: "Aws", params: update } });
      }}
      groups={{
        "": [
          {
            label: t("General"),
            fields: {
              region: {
                description: t(
                  "Configure the AWS region to launch the instance in.",
                ),
                placeholder: t("Input region"),
              },
              instance_type: {
                description: t("Choose the instance type to launch"),
                placeholder: t("Input instance type"),
              },
              ami_id: {
                description: t(
                  "Create an AMI with Docker and Komodo Periphery installed.",
                ),
                placeholder: t("Input AMI ID"),
              },
              volume_gb: {
                description: t(
                  "The size of the disk to attach to the instance.",
                ),
                placeholder: t("Input size"),
              },
              key_pair_name: {
                description: t("Attach a key pair to the instance"),
                placeholder: t("Input key pair name"),
              },
            },
          },
          {
            label: t("Network"),
            fields: {
              subnet_id: {
                description: t(
                  "Configure the subnet to launch the instance in.",
                ),
                placeholder: t("Input subnet ID"),
              },
              security_group_ids: (values, set) => (
                <ConfigList
                  label={t("Security Group IDs")}
                  description={t("Attach security groups to the instance.")}
                  field="security_group_ids"
                  values={values ?? []}
                  set={set}
                  disabled={disabled}
                  placeholder={t("Input ID")}
                />
              ),
              assign_public_ip: {
                description: t(
                  "Whether to assign a public IP to the build instance.",
                ),
              },
              use_public_ip: {
                description: t(
                  "Whether to connect to the instance over the public IP. Otherwise, will use the internal IP.",
                ),
              },
            },
          },
          {
            label: t("User Data"),
            description: t("Run a script to setup the instance."),
            fields: {
              user_data: (user_data, set) => {
                return (
                  <MonacoEditor
                    value={user_data}
                    language="shell"
                    onValueChange={(user_data) => set({ user_data })}
                    readOnly={disabled}
                  />
                );
              },
            },
          },
        ],
        additional: [
          {
            label: t("Connection"),
            labelHidden: true,
            fields: {
              periphery_public_key: {
                label: t("Periphery Public Key"),
                description: t(
                  "If provided, the associated private key must be set as Periphery 'private_key'.",
                ),
                placeholder: t("custom-public-key"),
              },
              port: {
                description: t(
                  "Configure the port to connect to Periphery on.",
                ),
                placeholder: t("Input port"),
              },
              use_https: {
                description: t(
                  "Whether to connect to Periphery using HTTPS.",
                ),
              },
              insecure_tls: {
                description: t(
                  "Skip Periphery TLS certificate validation when HTTPS is enabled.",
                ),
              },
            },
          },
        ],
      }}
    />
  );
}
