import { Outlet } from "react-router-dom";
import {
  Box,
  Container,
  useMantineTheme,
  useMantineColorScheme,
  Paper,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import AdminSidebar from "../pages/admin/AdminSidebar";

const AdminLayout = () => {
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <Box
      style={{
        display: "flex",
        minHeight: "100vh",
        background: isDark ? theme.colors.dark[8] : "#f5f7fb",
        position: "relative",
      }}
    >
      {/* Sidebar - Desktop only */}
      <AdminSidebar />

      {/* Main Content */}
      <Box
        component="main"
        style={{
          marginLeft: isMobile ? 0 : 280,
          width: isMobile ? "100%" : "calc(100% - 280px)",
          minHeight: "100vh",
          padding: isMobile ? "16px 16px 20px 16px" : "24px 32px",
          paddingTop: isMobile ? "72px" : "24px",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        <Container
          fluid
          style={{
            padding: 0,
            maxWidth: "100%",
          }}
        >
          <Paper
            shadow="sm"
            radius="lg"
            p={{ base: 16, md: 24 }}
            style={{
              background: isDark ? theme.colors.dark[7] : "white",
              minHeight: isMobile ? "calc(100vh - 100px)" : "calc(100vh - 48px)",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            }}
          >
            <Outlet />
          </Paper>
        </Container>
      </Box>
    </Box>
  );
};

export default AdminLayout;