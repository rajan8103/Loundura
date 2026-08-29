import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Container,
  Text,
  Title,
  Badge,
  Stack,
  Group,
  Button,
  Box,
  SimpleGrid,
  Paper,
  Loader,
  Center,
  Table,
  TextInput,
  Select,
  Avatar,
  ThemeIcon,
  Divider,
  useMantineTheme,
  useMantineColorScheme,
  ScrollArea,
  Tooltip,
} from "@mantine/core";

import {
  FaSearch,
  FaUsers,
  FaUserShield,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaUserCheck,
  FaUserTimes,
} from "react-icons/fa";

import { fetchAllUsers } from "../../redux/slices/adminSlice";

const ManageUsers = () => {
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { users, loading, error } = useSelector((state) => state.admin);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  useEffect(() => {
    dispatch(fetchAllUsers());
  }, [dispatch]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchMatch =
        user.name?.toLowerCase().includes(search.toLowerCase()) ||
        user.email?.toLowerCase().includes(search.toLowerCase());
      const roleMatch = roleFilter === "All" || user.role === roleFilter;
      return searchMatch && roleMatch;
    });
  }, [users, search, roleFilter]);

  const stats = [
    { label: "Total Users", value: users.length, icon: FaUsers, color: "blue" },
    { label: "Admins", value: users.filter(u => u.role === "admin").length, icon: FaUserShield, color: "grape" },
    { label: "Customers", value: users.filter(u => u.role === "user").length, icon: FaUser, color: "green" },
  ];

  if (loading && users.length === 0) {
    return (
      <Center h="60vh">
        <Stack align="center" gap="md">
          <Loader size="xl" color="blue" />
          <Text size="lg" c="dimmed">Loading Users...</Text>
        </Stack>
      </Center>
    );
  }

  if (error) {
    return (
      <Center h="50vh">
        <Paper p="xl" radius="lg" withBorder>
          <Text c="red" ta="center" size="lg">{error}</Text>
        </Paper>
      </Center>
    );
  }

  return (
    <Box
      style={{
        minHeight: "100vh",
        background: isDark ? "#0a0a12" : "#f5f7fb",
        padding: "24px 0",
      }}
    >
      <Container size="xl" fluid>

        {/* ===== HEADER ===== */}
        <Group justify="space-between" align="center" mb="lg" wrap="wrap">
          <Stack gap={4}>
            <Group gap="sm" align="center">
              <Title
                order={1}
                style={{
                  fontSize: "clamp(28px, 3vw, 36px)",
                  fontWeight: 900,
                  color: isDark ? "white" : "#1a1a2e",
                }}
              >
                Manage Users
              </Title>
              <Badge
                size="lg"
                radius="xl"
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                style={{ fontWeight: 600 }}
              >
                {users.length} Users
              </Badge>
            </Group>
            <Text size="sm" c="dimmed">
              View and manage registered customers
            </Text>
          </Stack>

          <Group gap="sm">
            <Tooltip label="Total Users">
              <Badge
                size="lg"
                radius="xl"
                variant="light"
                color="blue"
                leftSection={<FaUsers size={14} />}
                style={{ fontWeight: 600 }}
              >
                {users.length}
              </Badge>
            </Tooltip>
            <Tooltip label="Admins">
              <Badge
                size="lg"
                radius="xl"
                variant="light"
                color="grape"
                leftSection={<FaUserShield size={14} />}
                style={{ fontWeight: 600 }}
              >
                {users.filter(u => u.role === "admin").length}
              </Badge>
            </Tooltip>
            <Tooltip label="Customers">
              <Badge
                size="lg"
                radius="xl"
                variant="light"
                color="green"
                leftSection={<FaUser size={14} />}
                style={{ fontWeight: 600 }}
              >
                {users.filter(u => u.role === "user").length}
              </Badge>
            </Tooltip>
          </Group>
        </Group>

        {/* ===== STATS CARDS ===== */}
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md" mb="xl">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Paper
                key={stat.label}
                radius="xl"
                p="lg"
                style={{
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 8px 30px rgba(79, 70, 229, 0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <Group justify="space-between">
                  <Box>
                    <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                      {stat.label}
                    </Text>
                    <Text
                      size="xl"
                      fw={900}
                      style={{
                        fontSize: "clamp(28px, 3vw, 38px)",
                        color: isDark ? "white" : "#1a1a2e",
                      }}
                    >
                      {stat.value}
                    </Text>
                  </Box>
                  <ThemeIcon
                    size={48}
                    radius="xl"
                    color={stat.color}
                    variant="light"
                    style={{
                      boxShadow: "0 4px 15px rgba(79, 70, 229, 0.1)",
                    }}
                  >
                    <Icon size={24} />
                  </ThemeIcon>
                </Group>
              </Paper>
            );
          })}
        </SimpleGrid>

        {/* ===== FILTERS ===== */}
        <Paper
          radius="xl"
          p="md"
          mb="xl"
          style={{
            background: isDark ? "rgba(255,255,255,0.03)" : "white",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
          }}
        >
          <Group gap="md" wrap="wrap">
            <TextInput
              placeholder="Search name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              radius="xl"
              size="md"
              leftSection={<FaSearch size={16} />}
              style={{ flex: 1, minWidth: 200 }}
              styles={{
                input: {
                  borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  color: isDark ? "white" : "#1a1a2e",
                },
              }}
            />

            <Select
              placeholder="Filter by role"
              value={roleFilter}
              onChange={setRoleFilter}
              data={[
                { value: "All", label: "📋 All Roles" },
                { value: "user", label: "👤 Users" },
                { value: "admin", label: "🛡️ Admins" },
              ]}
              radius="xl"
              size="md"
              style={{ width: 180 }}
              styles={{
                input: {
                  borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  color: isDark ? "white" : "#1a1a2e",
                  cursor: "pointer",
                },
              }}
            />

            <Button
              variant="subtle"
              color="gray"
              radius="xl"
              size="md"
              onClick={() => {
                setSearch("");
                setRoleFilter("All");
              }}
              style={{ fontWeight: 500 }}
            >
              Clear Filters
            </Button>
          </Group>
        </Paper>

        {/* ===== TABLE ===== */}
        <Paper
          radius="xl"
          style={{
            background: isDark ? "rgba(255,255,255,0.03)" : "white",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            overflow: "hidden",
          }}
        >
          <ScrollArea style={{ width: "100%" }}>
            <Table
              style={{
                minWidth: 600,
                "& thead tr th": {
                  color: isDark ? "rgba(255,255,255,0.6)" : "#6b7280",
                  fontWeight: 600,
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                  borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "#e9ecef"}`,
                  padding: "14px 16px",
                },
                "& tbody tr": {
                  transition: "all 0.2s ease",
                  "&:hover": {
                    background: isDark ? "rgba(255,255,255,0.03)" : "#f8f9fa",
                  },
                },
                "& tbody td": {
                  padding: "14px 16px",
                  borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.03)" : "#f1f3f5"}`,
                },
              }}
            >
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>User</Table.Th>
                  <Table.Th>Email</Table.Th>
                  <Table.Th>Mobile</Table.Th>
                  <Table.Th>Role</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {filteredUsers.length === 0 ? (
                  <Table.Tr>
                    <Table.Td colSpan={4}>
                      <Center py="xl">
                        <Stack align="center" gap="xs">
                          <FaUserTimes size={32} style={{ color: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db" }} />
                          <Text size="lg" c="dimmed">No Users Found</Text>
                          <Text size="sm" c="dimmed">
                            {search ? "Try adjusting your search" : "No users registered yet"}
                          </Text>
                        </Stack>
                      </Center>
                    </Table.Td>
                  </Table.Tr>
                ) : (
                  filteredUsers.map((user) => (
                    <Table.Tr key={user._id}>
                      <Table.Td>
                        <Group gap="sm">
                          <Avatar
                            size="md"
                            radius="xl"
                            color={user.role === "admin" ? "grape" : "blue"}
                            variant="light"
                          >
                            {user.name?.charAt(0) || "U"}
                          </Avatar>
                          <Box>
                            <Text size="sm" fw={600} c={isDark ? "white" : "#1a1a2e"}>
                              {user.name || "User"}
                            </Text>
                            <Text size="xs" c="dimmed">
                              ID: {user._id?.slice(-6) || "N/A"}
                            </Text>
                          </Box>
                        </Group>
                      </Table.Td>
                      <Table.Td>
                        <Group gap="xs">
                          <FaEnvelope size={14} color="#6b7280" />
                          <Text size="sm" c={isDark ? "rgba(255,255,255,0.7)" : "#4b5563"}>
                            {user.email}
                          </Text>
                        </Group>
                      </Table.Td>
                      <Table.Td>
                        <Group gap="xs">
                          <FaPhone size={14} color="#6b7280" />
                          <Text size="sm" c={isDark ? "rgba(255,255,255,0.7)" : "#4b5563"}>
                            {user.mobile || "N/A"}
                          </Text>
                        </Group>
                      </Table.Td>
                      <Table.Td>
                        <Badge
                          radius="xl"
                          color={user.role === "admin" ? "grape" : "blue"}
                          variant="light"
                          size="md"
                          leftSection={user.role === "admin" ? <FaUserShield size={14} /> : <FaUser size={14} />}
                          style={{ fontWeight: 600 }}
                        >
                          {user.role === "admin" ? "Admin" : "User"}
                        </Badge>
                      </Table.Td>
                    </Table.Tr>
                  ))
                )}
              </Table.Tbody>
            </Table>
          </ScrollArea>
        </Paper>

        {/* ===== FOOTER ===== */}
        <Divider my="xl" />
        <Group justify="space-between" wrap="wrap">
          <Text size="xs" c="dimmed">
            Manage all registered users efficiently
          </Text>
          <Text size="xs" c="dimmed">
            Showing {filteredUsers.length} of {users.length} users
            {search && ` (Filtered by: "${search}")`}
          </Text>
        </Group>

      </Container>
    </Box>
  );
};

export default ManageUsers;