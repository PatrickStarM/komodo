import { fmtUpperCamelcase } from "mogh_ui";
import { ConfigItem } from "mogh_ui";
import { Group, Pill, Select } from "@mantine/core";
import { Types } from "komodo_client";
import { alertTypesOf } from "@/lib/targets";
import { useT } from "@/lib/i18n";

// Every alert type an Alerter can filter on (a test alert goes to the
// Alerter tested whatever its filter), from the type checked map.
const ALERT_TYPES = alertTypesOf(undefined).filter((type) => type !== "Test");

export default function AlerterConfigAlertTypes({
  alertTypes,
  set,
  disabled,
}: {
  alertTypes: Types.AlertData["type"][];
  set: (alertTypes: Types.AlertData["type"][]) => void;
  disabled: boolean;
}) {
  const t = useT();
  return (
    <ConfigItem
      label={t("Alert Types")}
      description={t("Only send alerts of certain types.")}
    >
      <Group wrap="nowrap">
        <Select
          placeholder={t("Add Filter")}
          disabled={disabled}
          value={null}
          onChange={(type) =>
            set([...alertTypes, type as Types.AlertData["type"]])
          }
          w={300}
          data={ALERT_TYPES.filter(
            (alert_type) => !alertTypes.includes(alert_type),
          ).map((type) => ({
            value: type,
            label: t(fmtUpperCamelcase(type)),
          }))}
          searchable
        />
        {/* Pills with a real remove button (a keyboard target with a
            name), the badges were clickable only by mouse. */}
        <Pill.Group>
          {alertTypes.map((type) => (
            <Pill
              key={type}
              size="lg"
              withRemoveButton={!disabled}
              onRemove={() => set(alertTypes.filter((t) => t !== type))}
              removeButtonProps={{
                "aria-label": t("Remove {type}", {
                  type: t(fmtUpperCamelcase(type)),
                }),
              }}
            >
              {t(fmtUpperCamelcase(type))}
            </Pill>
          ))}
        </Pill.Group>
      </Group>
    </ConfigItem>
  );
}
