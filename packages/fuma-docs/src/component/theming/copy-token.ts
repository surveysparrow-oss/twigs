import { toast } from "@sparrowengg/twigs-react";

export const copyToken = async (token: string) => {
  try {
    await navigator.clipboard.writeText(`$${token}`);
    toast({
      variant: "success",
      title: `Copied $${token}`,
      css: {
        boxShadow: "none",
      },
    });
  } catch (err) {
    console.error("Failed to copy:", err);
    toast({
      variant: "error",
      title: "Copy failed",
      description: "Could not copy to clipboard",
      css: {
        boxShadow: "none",
      },
    });
  }
};
