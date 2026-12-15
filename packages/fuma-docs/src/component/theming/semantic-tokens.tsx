"use client";
import React from "react";
import { semanticTokens, tokenVar } from "@sparrowengg/twigs-react";
import { copyToken } from "./copy-token";

type TokenName = keyof typeof semanticTokens;

const groups: Array<{ prefix: string; title: string; description: string }> = [
  {
    prefix: "canvas",
    title: "Canvas",
    description: "Page backgrounds, the layer everything else sits on.",
  },
  {
    prefix: "bg",
    title: "Background",
    description:
      "Fills for surfaces, overlays, status colours, elevation and interaction states.",
  },
  {
    prefix: "border",
    title: "Border",
    description: "Borders and dividers, including form controls and the focus ring.",
  },
  {
    prefix: "text",
    title: "Text",
    description: "Text colours, from strongest to disabled, plus status and brand text.",
  },
  {
    prefix: "icon",
    title: "Icon",
    description: "The same steps as text, for icons.",
  },
  {
    prefix: "shadow",
    title: "Shadow",
    description: "Colours for box shadows.",
  },
  {
    prefix: "chart",
    title: "Chart",
    description: "Grid, axis and eight series colours for data visualisation.",
  },
];

// the cell behind each swatch, so transparent tokens show as they look on a page
const lightCanvas = tokenVar("white900");
const darkCanvas = tokenVar("charcoal700");

const usesText = (name: string) => name.startsWith("text.") || name.startsWith("icon.");

type Mode = "light" | "dark";

const toVar = (value: string) => tokenVar(value.replace(/^\$/, ""));

// inverse and on-color text is meant for a strong or brand surface, so it is shown on one
const textSurface = (name: string, mode: Mode) => {
  if (name.endsWith(".inverse")) return toVar(semanticTokens["bg.neutral.surface.strong"][mode]);
  if (name.endsWith(".on-color")) return toVar(semanticTokens["bg.brand.surface.default"][mode]);
  return undefined;
};

const Swatch = ({ name, mode }: { name: TokenName; mode: Mode }) => {
  const value = semanticTokens[name][mode];
  const color = toVar(value);
  return (
    <div className="flex items-center gap-2">
      {usesText(name) ? (
        <span
          className="w-8 h-8 rounded-md flex items-center justify-center text-sm font-semibold shrink-0"
          style={{ color, backgroundColor: textSurface(name, mode) }}
        >
          Aa
        </span>
      ) : (
        <span
          className="w-8 h-8 rounded-md shrink-0"
          style={{
            backgroundColor: color,
            boxShadow: "inset 0 0 0 1px rgba(128, 128, 128, 0.25)",
          }}
        />
      )}
      <code className="text-xs" style={{ color: "inherit", background: "none" }}>
        {value}
      </code>
    </div>
  );
};

const TokenTable = ({ names }: { names: TokenName[] }) => (
  <div className="overflow-x-auto">
    <table className="w-full !my-0">
      <thead>
        <tr>
          <th className="text-left" style={{ border: "none" }}>
            Token
          </th>
          <th className="text-left" style={{ border: "none", width: "190px" }}>
            Light
          </th>
          <th className="text-left" style={{ border: "none", width: "190px" }}>
            Dark
          </th>
        </tr>
      </thead>
      <tbody>
        {names.map((name) => (
          <tr
            key={name}
            className="cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => copyToken(name)}
            title={`Click to copy $${name}`}
          >
            <td style={{ border: "none" }}>
              <code className="text-xs">${name}</code>
            </td>
            <td
              style={{
                border: "none",
                backgroundColor: lightCanvas,
                color: tokenVar("neutral800"),
              }}
            >
              <Swatch name={name} mode="light" />
            </td>
            <td
              style={{
                border: "none",
                backgroundColor: darkCanvas,
                color: tokenVar("secondary200"),
              }}
            >
              <Swatch name={name} mode="dark" />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** Every semantic colour token with its light and dark value, grouped by what it colours. */
export function SemanticTokens() {
  const names = Object.keys(semanticTokens) as TokenName[];

  return (
    <div className="space-y-8">
      {groups.map(({ prefix, title, description }) => (
        <div key={prefix}>
          <h4 className="text-base font-semibold text-fd-foreground mb-1">
            {title} <code className="text-xs">{prefix}.*</code>
          </h4>
          <p className="text-sm text-fd-muted-foreground !mt-0 mb-3">{description}</p>
          <TokenTable names={names.filter((name) => name.startsWith(`${prefix}.`))} />
        </div>
      ))}
    </div>
  );
}
