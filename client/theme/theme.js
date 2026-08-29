import { createTheme } from "@mantine/core";

const theme = createTheme({
  primaryColor: "blue",

  defaultRadius: "md",

  fontFamily:
    "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",

  headings: {
    fontFamily:
      "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontWeight: "700",
  },

  colors: {
    brand: [
      "#eef7ff",
      "#d9edff",
      "#b7dcff",
      "#8bc6ff",
      "#5cabff",
      "#3492ff",
      "#1976f3",
      "#0d63db",
      "#0953b7",
      "#073f8c",
    ],
  },

  primaryShade: {
    light: 6,
    dark: 8,
  },

  cursorType: "pointer",

  components: {
    Button: {
      defaultProps: {
        radius: "xl",
        size: "md",
      },
    },

    Card: {
      defaultProps: {
        radius: "lg",
        shadow: "sm",
        withBorder: true,
      },
    },

    Paper: {
      defaultProps: {
        radius: "lg",
        shadow: "sm",
      },
    },

    TextInput: {
      defaultProps: {
        radius: "md",
        size: "md",
      },
    },

    PasswordInput: {
      defaultProps: {
        radius: "md",
        size: "md",
      },
    },

    Select: {
      defaultProps: {
        radius: "md",
      },
    },

    Modal: {
      defaultProps: {
        centered: true,
        radius: "lg",
      },
    },

    Drawer: {
      defaultProps: {
        radius: "lg",
      },
    },

    Badge: {
      defaultProps: {
        radius: "xl",
      },
    },

    Avatar: {
      defaultProps: {
        radius: "xl",
      },
    },
  },
});

export default theme;
