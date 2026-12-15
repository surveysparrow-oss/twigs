import React, { useState } from "react";
import {
  Button,
  Checkbox,
  Chip,
  Flex,
  Switch,
  Text,
  ThemeProvider,
  createBrand,
} from "@sparrowengg/twigs-react";

// a brand needs all ten shades, from lightest (50) to darkest (900)
const indigo = createBrand("indigo", {
  50: "#EEF2FF",
  100: "#E0E7FF",
  200: "#C7D2FE",
  300: "#A5B4FC",
  400: "#818CF8",
  500: "#6366F1",
  600: "#4F46E5",
  700: "#4338CA",
  800: "#3730A3",
  900: "#312E81",
});

const rose = createBrand("rose", {
  50: "#FFF1F2",
  100: "#FFE4E6",
  200: "#FECDD3",
  300: "#FDA4AF",
  400: "#FB7185",
  500: "#F43F5E",
  600: "#E11D48",
  700: "#BE123C",
  800: "#9F1239",
  900: "#881337",
});

const brands = { teal: undefined, indigo, rose };

export default function ThemingBrand() {
  const [brand, setBrand] = useState<keyof typeof brands>("teal");

  return (
    <ThemeProvider brand={brands[brand]}>
      <Flex flexDirection="column" gap="$8" css={{ padding: "$16" }}>
        <Flex gap="$4">
          {Object.keys(brands).map((name) => (
            <Button
              key={name}
              color={name === brand ? "primary" : "default"}
              onClick={() => setBrand(name as keyof typeof brands)}
            >
              {name}
            </Button>
          ))}
        </Flex>
        <Flex
          flexDirection="column"
          gap="$6"
          css={{
            padding: "$12",
            borderRadius: "$xl",
            border: "1px solid $border.neutral.subtle",
          }}
        >
          <Text size="lg" weight="bold" css={{ color: "$text.brand.default" }}>
            The brand colour follows everywhere
          </Text>
          <Flex gap="$6" alignItems="center">
            <Checkbox checked>Checkbox</Checkbox>
            <Switch checked />
            <Chip color="primary">Chip</Chip>
          </Flex>
          <Flex
            css={{
              padding: "$6",
              borderRadius: "$lg",
              backgroundColor: "$bg.brand.overlay.subtle",
              color: "$text.brand.emphasis",
            }}
          >
            Brand overlay, built from the brand&apos;s 500 shade
          </Flex>
          <Flex gap="$4">
            <Button>Primary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
          </Flex>
        </Flex>
      </Flex>
    </ThemeProvider>
  );
}
