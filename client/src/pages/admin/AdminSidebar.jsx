import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Box,
  Stack,
  Text,
  Group,
  Button,
  Drawer,
  useMantineTheme,
  useMantineColorScheme,
  Divider,
  Avatar,
  Badge,
  ActionIcon,
  Tooltip,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks"; // ✅ CORRECT IMPORT
import { useDisclosure } from "@mantine/hooks";

import {
  FaHome,
  FaUsers,
  FaShoppingBag,
  FaConciergeBell,
  FaTags,
  FaChartLine,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

const AdminSidebar = () => {
  const [mobileOpened, { toggle, close }] = useDisclosure(false);
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";
  const isMobile = useMediaQuery("(max-width: 768px)");
  const navigate = useNavigate();

  const links = [
    { name: "Dashboard", path: "/admin", icon: FaHome },
    { name: "Users", path: "/admin/users", icon: FaUsers },
    { name: "Orders", path: "/admin/orders", icon: FaShoppingBag },
    { name: "Services", path: "/admin/services", icon: FaConciergeBell },
    { name: "Offers", path: "/admin/offers", icon: FaTags },
    { name: "Revenue", path: "/admin/revenue", icon: FaChartLine },
    { name: "Contacts", path: "/admin/contacts", icon: FaEnvelope },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // ===== SIDEBAR CONTENT =====
  const SidebarContent = ({ closeDrawer }) => (
    <Box
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: isDark ? "#1a1a2e" : "#111827",
        color: "white",
        padding: "24px 16px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative Background */}
      <Box
        style={{
          position: "absolute",
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(79, 70, 229, 0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <Box
        style={{
          position: "absolute",
          bottom: -100,
          left: -100,
          width: 250,
          height: 250,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* ===== HEADER ===== */}
      <Box style={{ position: "relative", zIndex: 1 }}>
        <Group justify="space-between" align="center" mb="xl">
          <Group gap="sm">
            <Avatar
              size={50}
              radius="md"
              variant="gradient"
              gradient={{ from: "#4f46e5", to: "#7c3aed" }}
              style={{
                boxShadow: "0 8px 25px rgba(79, 70, 229, 0.35)",
              }}
            >
              L
            </Avatar>
            <Box>
              <Text
                fw={700}
                size="lg"
                style={{
                  color: "white",
                  lineHeight: 1.2,
                }}
              >
                Laundora
              </Text>
              <Text
                size="xs"
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontWeight: 500,
                  letterSpacing: 0.5,
                }}
              >
                Admin Panel
              </Text>
            </Box>
          </Group>

          {/* Close Button (Mobile Drawer) */}
          {isMobile && (
            <ActionIcon
              variant="subtle"
              color="gray"
              size="lg"
              onClick={closeDrawer}
              style={{
                color: "rgba(255,255,255,0.6)",
              }}
            >
              <FaTimes size={22} />
            </ActionIcon>
          )}
        </Group>

        <Divider
          style={{
            borderColor: "rgba(255,255,255,0.06)",
            marginBottom: 24,
          }}
        />
      </Box>

      {/* ===== NAVIGATION ===== */}
      <Stack gap="6px" style={{ flex: 1, position: "relative", zIndex: 1 }}>
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/admin"}
              onClick={closeDrawer}
              style={({ isActive }) => ({
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "12px 16px",
                borderRadius: 12,
                textDecoration: "none",
                color: isActive ? "white" : "rgba(255,255,255,0.6)",
                background: isActive
                  ? "linear-gradient(135deg, rgba(79, 70, 229, 0.25), rgba(124, 58, 237, 0.15))"
                  : "transparent",
                border: isActive
                  ? "1px solid rgba(79, 70, 229, 0.3)"
                  : "1px solid transparent",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                fontWeight: isActive ? 600 : 500,
                position: "relative",
              })}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <Box
                      style={{
                        position: "absolute",
                        left: -16,
                        top: "50%",
                        transform: "translateY(-50%)",
                        width: 3,
                        height: 30,
                        borderRadius: "0 4px 4px 0",
                        background: "linear-gradient(180deg, #4f46e5, #7c3aed)",
                      }}
                    />
                  )}
                  <Icon
                    size={18}
                    style={{
                      opacity: isActive ? 1 : 0.6,
                      transition: "all 0.3s ease",
                      minWidth: 20,
                    }}
                  />
                  <Text
                    size="sm"
                    style={{
                      color: isActive ? "white" : "rgba(255,255,255,0.6)",
                      fontWeight: isActive ? 600 : 500,
                      transition: "all 0.3s ease",
                    }}
                  >
                    {link.name}
                  </Text>

                  {isActive && (
                    <Badge
                      size="xs"
                      radius="xl"
                      variant="gradient"
                      gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                      style={{
                        marginLeft: "auto",
                        fontWeight: 600,
                        fontSize: 9,
                        padding: "2px 10px",
                      }}
                    >
                      Active
                    </Badge>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </Stack>

      {/* ===== FOOTER ===== */}
      <Box style={{ position: "relative", zIndex: 1, marginTop: 20 }}>
        <Divider
          style={{
            borderColor: "rgba(255,255,255,0.06)",
            marginBottom: 16,
          }}
        />

        <Button
          fullWidth
          radius="md"
          variant="gradient"
          gradient={{ from: "#ef4444", to: "#dc2626" }}
          leftSection={<FaSignOutAlt size={18} />}
          onClick={logout}
          style={{
            fontWeight: 600,
            padding: "12px",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 20px rgba(239, 68, 68, 0.25)",
          }}
        >
          Logout
        </Button>

        <Text
          size="xs"
          ta="center"
          style={{
            color: "rgba(255,255,255,0.15)",
            marginTop: 12,
            fontSize: 9,
            letterSpacing: 0.5,
          }}
        >
          v2.0 • Laundora Admin
        </Text>
      </Box>
    </Box>
  );

  // ===== RENDER =====
  return (
    <>
      {/* ===== MOBILE HAMBURGER BUTTON ===== */}
      {isMobile && (
        <ActionIcon
          variant="gradient"
          gradient={{ from: "#4f46e5", to: "#7c3aed" }}
          size="lg"
          radius="md"
          style={{
            position: "fixed",
            top: 12,
            left: 12,
            zIndex: 999,
            boxShadow: "0 8px 25px rgba(79, 70, 229, 0.35)",
          }}
          onClick={toggle}
        >
          <FaBars size={20} />
        </ActionIcon>
      )}

      {/* ===== DESKTOP SIDEBAR ===== */}
      {!isMobile && (
        <Box
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: 280,
            height: "100vh",
            zIndex: 100,
          }}
        >
          <SidebarContent closeDrawer={() => {}} />
        </Box>
      )}

      {/* ===== MOBILE DRAWER ===== */}
      <Drawer
        opened={mobileOpened}
        onClose={close}
        size="280px"
        padding={0}
        withCloseButton={false}
        styles={{
          root: {
            zIndex: 999,
          },
          overlay: {
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
          },
        }}
      >
        <SidebarContent closeDrawer={close} />
      </Drawer>
    </>
  );
};

export default AdminSidebar;
