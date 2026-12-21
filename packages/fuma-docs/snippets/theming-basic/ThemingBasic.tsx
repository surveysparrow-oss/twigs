import React from "react";
import { Avatar, Box, Button, Flex, Text } from "@sparrowengg/twigs-react";

export default function ThemingBasic() {
  return (
    <Flex
      flexDirection="column"
      gap="$8"
      alignItems="center"
      css={{ padding: "$16", backgroundColor: "$bg.page.subtle", minHeight: "100vh" }}
    >
      <Button
        variant="outline"
        css={{
          color: "$text.attention.default",
          backgroundColor: "$bg.attention.overlay.subtle",
          borderColor: "$border.attention.default",
          borderRadius: "$xl",
          padding: "$6 $7",
          "&:hover, &:focus": {
            backgroundColor: "$bg.attention.surface.strong !important",
            color: "$text.on-color.default !important",
            borderColor: "$border.attention.strong !important",
          },
        }}
      >
        Twigs - v2
      </Button>
      <Text
        css={{
          fontSize: "$2xl",
          lineHeight: "$lg",
          fontWeight: "$5",
          color: "$text.brand.default",
        }}
      >
        Explore Build Connect
      </Text>
      <Text css={{ color: "$text.neutral.muted", textAlign: "center" }}>
        Beautiful and customizable React UI for your applications by
        SurveySparrow
      </Text>
      <Flex
        flexDirection="column"
        gap="$4"
        css={{
          maxWidth: "640px",
          padding: "$8",
          borderRadius: "$lg",
          backgroundColor: "$bg.elevation.raised",
          border: "1px solid $border.neutral.subtle",
          boxShadow: "0px 2px 8px $colors$shadow.neutral.default",
        }}
      >
        <Text size="md" weight="medium" css={{ color: "$text.neutral.strong" }}>
          SurveySparrow
        </Text>
        <Text css={{ color: "$text.neutral.default" }}>
          Twigs is the gold standard of &quot;just enough design system&quot;,
          where they have figured out the minimal viable token architecture and
          an infinitely flexible base component kit. I constantly look to them
          for inspiration.
        </Text>
        <Flex gap="$4" alignItems="center">
          <Avatar
            src="https://i.pravatar.cc/150?img=38"
            name="Hemant"
            size="md"
          />
          <Box>
            <Text css={{ color: "$text.neutral.strong" }}>Hemant</Text>
            <Text css={{ color: "$text.neutral.subtle" }}>Developer, SurveySparrow</Text>
          </Box>
        </Flex>
      </Flex>
    </Flex>
  );
}
