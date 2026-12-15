import React, { useState } from "react";
import {
  Alert,
  Button,
  Chip,
  Flex,
  Input,
  Text,
  ThemeProvider,
  ThemeMode,
  tokenVar,
  useColorMode,
  useColorModeValue,
} from "@sparrowengg/twigs-react";
import { BellIcon } from "@sparrowengg/twigs-react-icons";

const modes: ThemeMode[] = ["light", "dark", "system"];

function ModeSwitch() {
  // mode is what the app asked for, colorMode is what is applied
  const { mode, colorMode, setColorMode, toggleColorMode } = useColorMode();

  return (
    <Flex gap="$4" alignItems="center" wrap="wrap">
      {modes.map((option) => (
        <Button
          key={option}
          color={option === mode ? "primary" : "default"}
          onClick={() => setColorMode(option)}
        >
          {option}
        </Button>
      ))}
      <Button variant="outline" color="secondary" onClick={toggleColorMode}>
        Toggle
      </Button>
      <Text css={{ color: "$text.muted" }}>Applied: {colorMode}</Text>
    </Flex>
  );
}

function Card() {
  const greeting = useColorModeValue("Good morning", "Good evening");

  return (
    <Flex
      flexDirection="column"
      gap="$6"
      css={{
        padding: "$12",
        borderRadius: "$xl",
        backgroundColor: "$bg.elevation.raised",
        border: "1px solid $border.neutral.subtle",
      }}
    >
      <Flex gap="$4" alignItems="center">
        {/* icons take a colour string, so use tokenVar to follow the mode */}
        <BellIcon size={24} color={tokenVar("icon.brand.default")} />
        <Text size="lg" weight="bold" css={{ color: "$text.strong" }}>
          {greeting}
        </Text>
        <Chip color="primary">New</Chip>
      </Flex>
      <Text css={{ color: "$text.default" }}>
        Every Twigs component takes its colours from semantic tokens, so it
        follows the colour mode without any extra code.
      </Text>
      <Input placeholder="Search tickets" />
      <Alert status="success">Your changes are saved.</Alert>
      <Flex gap="$4">
        <Button>Save</Button>
        <Button variant="outline" color="secondary">
          Cancel
        </Button>
      </Flex>
    </Flex>
  );
}

export default function ThemingDarkMode() {
  // the app holds the mode; keep it in local storage or user settings to remember it
  const [mode, setMode] = useState<ThemeMode>("light");

  return (
    <ThemeProvider mode={mode} onModeChange={setMode}>
      <Flex flexDirection="column" gap="$8" css={{ padding: "$16" }}>
        <ModeSwitch />
        <Card />
      </Flex>
    </ThemeProvider>
  );
}
