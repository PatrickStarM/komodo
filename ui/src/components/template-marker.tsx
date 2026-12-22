import { resourceTypeLabel, useT } from "@/lib/i18n";
import { UsableResource } from "@/resources";
import { Badge, HoverCard, Text } from "@mantine/core";

export const TemplateMarker = ({ type }: { type: UsableResource }) => {
  const t = useT();
  return (
    <HoverCard>
      <HoverCard.Target>
        <Badge radius="sm" px="0.3rem" color="gray" c="inherit">
          T
        </Badge>
      </HoverCard.Target>
      <HoverCard.Dropdown>
        <Text>
          {t("This {type} is a template.", {
            type: resourceTypeLabel(type),
          })}
        </Text>
      </HoverCard.Dropdown>
    </HoverCard>
  );
};
