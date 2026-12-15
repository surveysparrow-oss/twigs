"use client";
import React from "react";
import { defaultTheme, tokenVar } from "@sparrowengg/twigs-react";
import { copyToken } from "./copy-token";

type Shade = { token: string; step: string; percent: string };

// alpha tokens are named like primaryAlpha200 and hold color-mix(in srgb, $primary500 8%, transparent)
const alphaScales = () => {
  const scales: Record<string, Shade[]> = {};
  Object.entries(defaultTheme.colors).forEach(([token, value]) => {
    const match = token.match(/^([a-z]+)Alpha(\d+)$/);
    if (!match) return;
    const [, scale, step] = match;
    const percent = String(value).match(/(\d+(?:\.\d+)?)%/)?.[1] ?? "";
    (scales[scale] ??= []).push({ token, step, percent });
  });
  return scales;
};

/** The transparent shades of each colour, shown over a checkered background. */
export function AlphaColors() {
  return (
    <div className="space-y-6">
      {Object.entries(alphaScales()).map(([scale, shades]) => (
        <div key={scale}>
          <h4 className="text-base font-semibold text-fd-foreground mb-3">
            {scale}Alpha
          </h4>
          <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
            {shades.map(({ token, step, percent }) => (
              <div key={token} className="text-center">
                <div
                  className="h-12 w-full rounded-md border border-fd-border cursor-pointer transition-all hover:scale-105"
                  style={{
                    backgroundImage:
                      "conic-gradient(#e5e5e5 25%, #fff 0 50%, #e5e5e5 0 75%, #fff 0)",
                    backgroundSize: "12px 12px",
                  }}
                  onClick={() => copyToken(token)}
                  title={`Click to copy $${token}`}
                >
                  <div
                    className="h-full w-full rounded-md"
                    style={{ backgroundColor: tokenVar(token) }}
                  />
                </div>
                <div className="mt-2 text-xs font-medium text-fd-foreground">{step}</div>
                <div className="text-xs text-fd-muted-foreground font-mono">{percent}%</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
