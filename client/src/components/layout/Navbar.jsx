import { useState } from "react";
import {
  AppShell,
  Group,
  Button,
  Burger,
  Drawer,
  Stack,
  Text,
  Avatar,
  Menu,
  UnstyledButton,
  Indicator,
  ActionIcon,
  Container,
  Flex,
  Box,
  Divider,
  useMantineTheme,
  useMantineColorScheme,
} from "@mantine/core";

import { useDisclosure } from "@mantine/hooks";

import {
  IconShoppingCart,
  IconUser,
  IconLogout,
  IconChevronDown,
  IconHome,
  IconWash,
  IconGift,
  IconInfoCircle,
  IconHelp,
  IconPhone,
  IconDashboard,
} from "@tabler/icons-react";

import { Link, NavLink, useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../../redux/slices/authSlice";

const Navbar = () => {
  const [opened, { toggle, close }] = useDisclosure(false);
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { token, user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);
  const isLoggedIn = Boolean(token);

  const handleLogout = () => {
    dispatch(logoutUser());
    close();
    navigate("/login");
  };

  const navLinks = [
    { label: "Home", path: "/", icon: IconHome },
    { label: "Services", path: "/services", icon: IconWash },
    { label: "Offers", path: "/offers", icon: IconGift },
    { label: "About", path: "/about", icon: IconInfoCircle },
    { label: "FAQ", path: "/faq", icon: IconHelp },
    { label: "Contact", path: "/contact", icon: IconPhone },
  ];

  return (
    <AppShell.Header
      style={{
        backgroundColor: isDark ? theme.colors.dark[7] : "rgba(255,255,255,0.95)",
        backdropFilter: "blur(18px)",
        borderBottom: `1px solid ${isDark ? theme.colors.dark[4] : "#e9ecef"}`,
        height: 80,
      }}
    >
      <Container fluid px={{ base: "md", sm: "lg", md: "xl" }}>
        <Flex
          h={80}
          w="100%"
          align="center"
          justify="space-between"
          style={{ maxWidth: "100%" }}
        >
          {/* ===== LOGO ===== */}
          <Link
            to="/"
            style={{
              textDecoration: "none",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <Stack gap={0}>
              <Text
                fw={900}
                variant="gradient"
                gradient={{ from: "indigo", to: "cyan" }}
                style={{
                  fontSize: "clamp(24px, 3vw, 34px)",
                  lineHeight: 1.1,
                }}
              >
                Laundora
              </Text>
              <Text
                c="dimmed"
                fw={700}
                tt="uppercase"
                style={{
                  fontSize: "clamp(7px, 0.9vw, 10px)",
                  letterSpacing: 2,
                  lineHeight: 1.2,
                }}
              >
                Luxury Care For Every Wear
              </Text>
            </Stack>
          </Link>

          {/* ===== DESKTOP NAV ===== */}
          <Group
            gap={{ base: 20, lg: 28 }}
            visibleFrom="md"
            style={{
              flex: 1,
              justifyContent: "center",
              flexWrap: "nowrap",
            }}
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                style={({ isActive }) => ({
                  textDecoration: "none",
                  color: isActive ? "#228be6" : isDark ? "#ced4da" : "#495057",
                  fontWeight: isActive ? 700 : 500,
                  transition: ".25s",
                  display: "inline-block",
                  padding: "8px 4px",
                  fontSize: "clamp(13px, 1vw, 15px)",
                  whiteSpace: "nowrap",
                  borderBottom: isActive ? "2px solid #228be6" : "2px solid transparent",
                })}
              >
                {item.label}
              </NavLink>
            ))}

            {isLoggedIn && (
              <NavLink
                to="/orders"
                style={({ isActive }) => ({
                  textDecoration: "none",
                  color: isActive ? "#228be6" : isDark ? "#ced4da" : "#495057",
                  fontWeight: isActive ? 700 : 500,
                  transition: ".25s",
                  display: "inline-block",
                  padding: "8px 4px",
                  fontSize: "clamp(13px, 1vw, 15px)",
                  whiteSpace: "nowrap",
                  borderBottom: isActive ? "2px solid #228be6" : "2px solid transparent",
                })}
              >
                My Orders
              </NavLink>
            )}
          </Group>

          {/* ===== RIGHT ACTIONS ===== */}
          <Group
            gap="sm"
            visibleFrom="md"
            style={{
              flexShrink: 0,
            }}
          >
            <Indicator
              inline
              disabled={cartCount === 0}
              label={cartCount}
              size={18}
              color="red"
            >
              <ActionIcon
                component={Link}
                to="/cart"
                variant="light"
                color="blue"
                radius="xl"
                size="xl"
              >
                <IconShoppingCart size={22} />
              </ActionIcon>
            </Indicator>

            {!isLoggedIn ? (
              <>
                <Button
                  component={Link}
                  to="/login"
                  variant="default"
                  radius="xl"
                  size="sm"
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/register"
                  radius="xl"
                  size="sm"
                >
                  Register
                </Button>
              </>
            ) : (
              <Menu shadow="lg" width={220} position="bottom-end">
                <Menu.Target>
                  <UnstyledButton>
                    <Group gap={8}>
                      <Avatar color="blue" radius="xl" size="md">
                        {user?.name?.charAt(0) || <IconUser size={18} />}
                      </Avatar>
                      <IconChevronDown size={16} />
                    </Group>
                  </UnstyledButton>
                </Menu.Target>

                <Menu.Dropdown>
                  <Menu.Label>Account</Menu.Label>
                  
                  {/* ===== DASHBOARD - NEW ===== */}
                  <Menu.Item
                    component={Link}
                    to="/dashboard"
                    leftSection={<IconDashboard size={16} />}
                    style={{
                      fontWeight: 500,
                      transition: "all 0.3s ease",
                      "&:hover": {
                        background: "rgba(34, 139, 230, 0.08)",
                      },
                    }}
                  >
                    Dashboard
                  </Menu.Item>

                  <Menu.Item
                    component={Link}
                    to="/profile"
                    leftSection={<IconUser size={16} />}
                  >
                    Profile
                  </Menu.Item>

                  <Menu.Item
                    component={Link}
                    to="/orders"
                    leftSection={<IconShoppingCart size={16} />}
                  >
                    My Orders
                  </Menu.Item>

                  <Divider my="xs" />

                  <Menu.Item
                    color="red"
                    leftSection={<IconLogout size={16} />}
                    onClick={handleLogout}
                  >
                    Logout
                  </Menu.Item>
                </Menu.Dropdown>
              </Menu>
            )}
          </Group>

          {/* ===== MOBILE BURGER ===== */}
          <Burger
            opened={opened}
            onClick={toggle}
            hiddenFrom="md"
            size="sm"
            aria-label="Toggle navigation"
          />
        </Flex>
      </Container>

      {/* ===== MOBILE DRAWER ===== */}
      <Drawer
        opened={opened}
        onClose={close}
        title={
          <Text fw={900} variant="gradient" gradient={{ from: "indigo", to: "cyan" }}>
            Laundora
          </Text>
        }
        padding="lg"
        size={{ base: "80%", xs: "70%" }}
        styles={{
          body: {
            padding: 0,
          },
        }}
      >
        <Stack gap="md" p="md">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.path}
                component={Link}
                to={item.path}
                variant="subtle"
                color="dark"
                justify="flex-start"
                leftSection={<Icon size={18} />}
                onClick={close}
                fullWidth
                styles={(theme) => ({
                  root: {
                    fontWeight: 500,
                    "&:hover": {
                      backgroundColor: theme.colors.blue[0],
                    },
                  },
                })}
              >
                {item.label}
              </Button>
            );
          })}

          {isLoggedIn && (
            <>
              {/* ===== DASHBOARD - MOBILE ===== */}
              <Button
                component={Link}
                to="/dashboard"
                variant="subtle"
                color="dark"
                justify="flex-start"
                leftSection={<IconDashboard size={18} />}
                onClick={close}
                fullWidth
                styles={(theme) => ({
                  root: {
                    fontWeight: 500,
                    "&:hover": {
                      backgroundColor: theme.colors.blue[0],
                    },
                  },
                })}
              >
                Dashboard
              </Button>

              <Button
                component={Link}
                to="/orders"
                variant="subtle"
                color="dark"
                justify="flex-start"
                leftSection={<IconShoppingCart size={18} />}
                onClick={close}
                fullWidth
              >
                My Orders
              </Button>
            </>
          )}

          <Divider my="sm" />

          <Button
            component={Link}
            to="/cart"
            variant="light"
            color="blue"
            leftSection={<IconShoppingCart size={18} />}
            onClick={close}
            fullWidth
          >
            Cart ({cartCount})
          </Button>

          {!isLoggedIn ? (
            <>
              <Button
                component={Link}
                to="/login"
                variant="default"
                onClick={close}
                fullWidth
              >
                Login
              </Button>
              <Button
                component={Link}
                to="/register"
                variant="filled"
                onClick={close}
                fullWidth
              >
                Register
              </Button>
            </>
          ) : (
            <>
              <Button
                component={Link}
                to="/profile"
                variant="light"
                leftSection={<IconUser size={18} />}
                onClick={close}
                fullWidth
              >
                Profile
              </Button>
              <Button
                color="red"
                variant="light"
                leftSection={<IconLogout size={18} />}
                onClick={handleLogout}
                fullWidth
              >
                Logout
              </Button>
            </>
          )}
        </Stack>
      </Drawer>
    </AppShell.Header>
  );
};

export default Navbar;