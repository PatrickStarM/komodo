import {
  StatusBadge as MoghStatusBadge,
  type ColorIntention,
} from "mogh_ui";
import { ComponentPropsWithoutRef } from "react";
import { useT } from "@/lib/i18n";

/**
 * Komodo's StatusBadge with the label translated to the active language
 * (Core gives states and other values as enum strings, eg. `not_deployed`).
 */
export default function StatusBadge({
  text,
  intent,
  ...props
}: {
  text?: string;
  intent: ColorIntention;
} & Omit<ComponentPropsWithoutRef<"div">, "children">) {
  const t = useT();
  return (
    <MoghStatusBadge
      text={text ? t(text) : text}
      intent={intent}
      {...props}
    />
  );
}
