import { translate } from "@/lib/i18n";
import { ConfigGroupArgs, ConfigList } from "mogh_ui";

/**
 * The `links` field of a resource config: the quick links its header
 * shows. One copy for every resource with links (it was written out in
 * five configs, and missing from the Server's, whose header shows them).
 */
export function linksField<T extends { links?: string[] }>(disabled: boolean) {
  return (values: string[] | undefined, set: (value: Partial<T>) => void) => (
    <ConfigList<T>
      label={translate("Links")}
      addLabel={translate("Add Link")}
      description={translate("Add quick links in the resource header")}
      field="links"
      values={values ?? []}
      set={set}
      disabled={disabled}
      placeholder={translate("Input link")}
    />
  );
}

/** The "Links" config group of [linksField]. */
export function linksGroup<T extends { links?: string[] }>(
  disabled: boolean,
): ConfigGroupArgs<T> {
  return {
    label: translate("Links"),
    labelHidden: true,
    fields: { links: linksField<T>(disabled) } as ConfigGroupArgs<T>["fields"],
  };
}
