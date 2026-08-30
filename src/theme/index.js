import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  theme: {
    tokens: {
      fonts: {
        heading: { value: `'Bricolage Grotesque', sans-serif` },
        body: { value: `'DM Sans', sans-serif` },
      },
    },
  },
});

export const theme = createSystem(defaultConfig, config);
