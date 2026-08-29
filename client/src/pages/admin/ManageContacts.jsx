import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  Container,
  Grid,
  Text,
  Title,
  Badge,
  Stack,
  Group,
  Button,
  Box,
  Paper,
  Divider,
  Table,
  Loader,
  Center,
  ThemeIcon,
  Modal,
  Textarea,
  Select,
  useMantineTheme,
  useMantineColorScheme,
  Pagination,
  Alert,
  ActionIcon,
  Tooltip,
  ScrollArea,
  Avatar,
  Chip,
  SimpleGrid,
} from "@mantine/core";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaUser,
  FaTrash,
  FaEye,
  FaReply,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaInbox,
  FaSpinner,
  FaFilter,
  FaSync,
  FaTimes,
  FaCheck,
  FaPaperPlane,
} from "react-icons/fa";

import {
  fetchAllContacts,
  fetchContactStats,
  updateContactStatus,
  deleteContact,
  clearContactState,
} from "../../redux/slices/contactSlice";

// ==========================================
// STATUS CONFIGURATION
// ==========================================
const statusConfig = {
  new: {
    label: "New",
    color: "blue",
    icon: <FaClock size={14} />,
  },
  read: {
    label: "Read",
    color: "gray",
    icon: <FaEye size={14} />,
  },
  replied: {
    label: "Replied",
    color: "green",
    icon: <FaReply size={14} />,
  },
  resolved: {
    label: "Resolved",
    color: "teal",
    icon: <FaCheckCircle size={14} />,
  },
};

const ManageContacts = () => {
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { contacts, stats, loading, success, error } = useSelector(
    (state) => state.contact,
  );

  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [selectedContact, setSelectedContact] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [adminResponse, setAdminResponse] = useState("");
  const [newStatus, setNewStatus] = useState("replied");
  
  // ✅ Use refs to track toast
  const successRef = useRef(false);
  const errorRef = useRef(false);
  const initialLoadRef = useRef(true); // ✅ Track initial load

  useEffect(() => {
    dispatch(fetchAllContacts(filter));
    dispatch(fetchContactStats());
  }, [dispatch, filter]);

  // Clear states on unmount
  useEffect(() => {
    return () => {
      dispatch(clearContactState());
      successRef.current = false;
      errorRef.current = false;
      initialLoadRef.current = true;
    };
  }, [dispatch]);

  // ✅ FIXED: Handle success/error - ONLY show toast on user actions, not initial load
  useEffect(() => {
    // ✅ Skip if it's the initial load
    if (initialLoadRef.current) {
      // After first load, set to false so future updates work
      if (!loading) {
        initialLoadRef.current = false;
      }
      return;
    }

    // Handle Success - only for update/delete actions
    if (success && !successRef.current) {
      successRef.current = true;
      toast.success("✅ Contact updated successfully!");
      dispatch(clearContactState());
      dispatch(fetchAllContacts(filter));
      dispatch(fetchContactStats());
      // Reset after 3 seconds
      setTimeout(() => {
        successRef.current = false;
      }, 3000);
    }

    // Handle Error
    if (error && !errorRef.current) {
      errorRef.current = true;
      toast.error(error || "❌ Failed to update contact");
      dispatch(clearContactState());
      setTimeout(() => {
        errorRef.current = false;
      }, 3000);
    }

    // Reset if both success and error are false
    if (!success && !error) {
      successRef.current = false;
      errorRef.current = false;
    }
  }, [success, error, loading, dispatch, filter]);

  const handleViewContact = (contact) => {
    setSelectedContact(contact);
    setShowDetailModal(true);
  };

  const handleReplyContact = (contact) => {
    setSelectedContact(contact);
    setAdminResponse("");
    setNewStatus("replied");
    setShowReplyModal(true);
  };

  const handleDeleteContact = (contact) => {
    setSelectedContact(contact);
    setShowDeleteModal(true);
  };

  const handleUpdateStatus = async () => {
    if (!selectedContact) return;

    try {
      // Reset refs before new action
      successRef.current = false;
      errorRef.current = false;
      
      await dispatch(
        updateContactStatus({
          id: selectedContact._id,
          data: {
            status: newStatus,
            adminResponse: adminResponse || undefined,
          },
        })
      ).unwrap();
      setShowReplyModal(false);
      setSelectedContact(null);
      setAdminResponse("");
    } catch (error) {
      // Error handled by useEffect
    }
  };

  const handleDelete = async () => {
    if (!selectedContact) return;

    try {
      successRef.current = false;
      errorRef.current = false;
      
      await dispatch(deleteContact(selectedContact._id)).unwrap();
      setShowDeleteModal(false);
      setSelectedContact(null);
      dispatch(fetchAllContacts(filter));
      dispatch(fetchContactStats());
    } catch (error) {
      toast.error(error || "❌ Failed to delete contact");
    }
  };

  const getStatusBadge = (status) => {
    const config = statusConfig[status] || statusConfig.new;
    return (
      <Badge
        size="sm"
        radius="xl"
        color={config.color}
        variant="light"
        leftSection={config.icon}
        style={{
          textTransform: "capitalize",
          fontWeight: 600,
        }}
      >
        {config.label}
      </Badge>
    );
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Stats Cards
  const statsCards = [
    {
      label: "Total Messages",
      value: stats.total || 0,
      icon: <FaInbox size={20} />,
      color: "blue",
    },
    {
      label: "New Messages",
      value: stats.newMessages || 0,
      icon: <FaClock size={20} />,
      color: "yellow",
    },
    {
      label: "Replied",
      value: stats.repliedMessages || 0,
      icon: <FaReply size={20} />,
      color: "green",
    },
    {
      label: "Resolved",
      value: stats.resolvedMessages || 0,
      icon: <FaCheckCircle size={20} />,
      color: "teal",
    },
  ];

  if (loading && contacts.length === 0) {
    return (
      <Center h="60vh">
        <Stack align="center" gap="md">
          <Loader size="xl" color="blue" />
          <Text size="lg" c="dimmed">
            Loading Contacts...
          </Text>
        </Stack>
      </Center>
    );
  }

  // Rest of the component remains the same
  return (
    <Box
      style={{
        minHeight: "100vh",
        background: isDark ? "#0a0a12" : "#f8fafc",
        padding: "24px 0",
      }}
    >
      <Container size="xl" fluid>
        {/* ===== HEADER ===== */}
        <Stack gap="md" mb="xl">
          <Group justify="space-between" align="center" wrap="wrap">
            <Stack gap={4}>
              <Title
                order={1}
                style={{
                  fontSize: "clamp(28px, 3vw, 38px)",
                  fontWeight: 900,
                  color: isDark ? "white" : "#0f172a",
                }}
              >
                <FaEnvelope style={{ marginRight: 12, color: "#4f46e5" }} />
                Contact Messages
              </Title>
              <Text size="sm" c="dimmed">
                Manage all customer inquiries and support messages
              </Text>
            </Stack>

            <Group gap="sm">
              <Tooltip label="Refresh">
                <ActionIcon
                  size="lg"
                  radius="xl"
                  variant="light"
                  color="blue"
                  onClick={() => {
                    successRef.current = false;
                    errorRef.current = false;
                    initialLoadRef.current = false; // ✅ Don't show toast on manual refresh
                    dispatch(fetchAllContacts(filter));
                    dispatch(fetchContactStats());
                  }}
                  style={{
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "rotate(180deg)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "rotate(0)";
                  }}
                >
                  <FaSync size={18} />
                </ActionIcon>
              </Tooltip>
            </Group>
          </Group>
        </Stack>

        {/* ===== STATS CARDS ===== */}
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md" mb="xl">
          {statsCards.map((stat, index) => (
            <Paper
              key={index}
              radius="xl"
              p="md"
              style={{
                background: isDark ? "rgba(255,255,255,0.03)" : "white",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 30px rgba(79, 70, 229, 0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <Group gap="md">
                <ThemeIcon
                  size={48}
                  radius="xl"
                  color={stat.color}
                  variant="light"
                >
                  {stat.icon}
                </ThemeIcon>
                <Box>
                  <Text size="xs" c="dimmed" fw={600} tt="uppercase">
                    {stat.label}
                  </Text>
                  <Text
                    size="xl"
                    fw={700}
                    style={{
                      fontSize: "clamp(24px, 2vw, 32px)",
                      color: isDark ? "white" : "#0f172a",
                    }}
                  >
                    {stat.value}
                  </Text>
                </Box>
              </Group>
            </Paper>
          ))}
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
            <Group gap="xs">
              <FaFilter size={16} color="#94a3b8" />
              <Text size="sm" fw={600} c="dimmed">
                Filter:
              </Text>
            </Group>

            <Select
              value={filter}
              onChange={(value) => setFilter(value)}
              data={[
                { value: "all", label: "All Messages" },
                { value: "new", label: "New" },
                { value: "read", label: "Read" },
                { value: "replied", label: "Replied" },
                { value: "resolved", label: "Resolved" },
              ]}
              radius="xl"
              size="sm"
              style={{ width: 180 }}
              styles={{
                input: {
                  borderColor: isDark ? "rgba(255,255,255,0.1)" : "#e2e8f0",
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  color: isDark ? "white" : "#1a1a2e",
                },
              }}
            />

            <Text size="xs" c="dimmed" style={{ marginLeft: "auto" }}>
              Showing {contacts.length} messages
            </Text>
          </Group>
        </Paper>

        {/* ===== CONTACTS TABLE ===== */}
        <Paper
          radius="xl"
          style={{
            background: isDark ? "rgba(255,255,255,0.03)" : "white",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            overflow: "hidden",
          }}
        >
          <ScrollArea>
            <Box style={{ minWidth: 800 }}>
              <Table striped highlightOnHover>
                <Table.Thead
                  style={{
                    background: isDark ? "rgba(255,255,255,0.02)" : "#f8fafc",
                  }}
                >
                  <Table.Tr>
                    <Table.Th style={{ padding: "16px 20px" }}>
                      <Text size="xs" fw={700} c="dimmed" tt="uppercase">
                        Customer
                      </Text>
                    </Table.Th>
                    <Table.Th style={{ padding: "16px 20px" }}>
                      <Text size="xs" fw={700} c="dimmed" tt="uppercase">
                        Message
                      </Text>
                    </Table.Th>
                    <Table.Th style={{ padding: "16px 20px" }}>
                      <Text size="xs" fw={700} c="dimmed" tt="uppercase">
                        Status
                      </Text>
                    </Table.Th>
                    <Table.Th style={{ padding: "16px 20px" }}>
                      <Text size="xs" fw={700} c="dimmed" tt="uppercase">
                        Received
                      </Text>
                    </Table.Th>
                    <Table.Th style={{ padding: "16px 20px" }} ta="center">
                      <Text size="xs" fw={700} c="dimmed" tt="uppercase">
                        Actions
                      </Text>
                    </Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {contacts.length === 0 ? (
                    <Table.Tr>
                      <Table.Td colSpan={5}>
                        <Center py="xl">
                          <Stack align="center" gap="sm">
                            <FaInbox size={48} color="#94a3b8" />
                            <Text size="lg" fw={600} c="dimmed">
                              No messages found
                            </Text>
                            <Text size="sm" c="dimmed">
                              Try changing your filter or search
                            </Text>
                          </Stack>
                        </Center>
                      </Table.Td>
                    </Table.Tr>
                  ) : (
                    contacts.map((contact) => (
                      <Table.Tr
                        key={contact._id}
                        style={{
                          transition: "all 0.3s ease",
                          cursor: "pointer",
                          background:
                            contact.status === "new" && !isDark
                              ? "#f0f7ff"
                              : "transparent",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = isDark
                            ? "rgba(255,255,255,0.05)"
                            : "#f1f5f9";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background =
                            contact.status === "new" && !isDark
                              ? "#f0f7ff"
                              : "transparent";
                        }}
                      >
                        <Table.Td style={{ padding: "16px 20px" }}>
                          <Group gap="sm">
                            <Avatar
                              size={36}
                              radius="xl"
                              color="blue"
                              variant="light"
                            >
                              {contact.name?.charAt(0)?.toUpperCase() || "U"}
                            </Avatar>
                            <Box>
                              <Text
                                size="sm"
                                fw={600}
                                c={isDark ? "white" : "#0f172a"}
                              >
                                {contact.name}
                              </Text>
                              <Text size="xs" c="dimmed">
                                <FaEnvelope
                                  size={10}
                                  style={{ marginRight: 4 }}
                                />
                                {contact.email}
                              </Text>
                              {contact.phone && (
                                <Text size="xs" c="dimmed">
                                  <FaPhoneAlt
                                    size={10}
                                    style={{ marginRight: 4 }}
                                  />
                                  {contact.phone}
                                </Text>
                              )}
                            </Box>
                          </Group>
                        </Table.Td>

                        <Table.Td style={{ padding: "16px 20px" }}>
                          <Text
                            size="sm"
                            c={isDark ? "white" : "#0f172a"}
                            style={{
                              maxWidth: 250,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {contact.message}
                          </Text>
                          {contact.subject && (
                            <Badge
                              size="xs"
                              radius="xl"
                              variant="outline"
                              color="gray"
                            >
                              {contact.subject}
                            </Badge>
                          )}
                        </Table.Td>

                        <Table.Td style={{ padding: "16px 20px" }}>
                          {getStatusBadge(contact.status)}
                        </Table.Td>

                        <Table.Td style={{ padding: "16px 20px" }}>
                          <Text size="sm" c="dimmed">
                            {formatDate(contact.createdAt)}
                          </Text>
                        </Table.Td>

                        <Table.Td style={{ padding: "16px 20px" }}>
                          <Group gap="xs" justify="center">
                            <Tooltip label="View Details">
                              <ActionIcon
                                variant="light"
                                color="blue"
                                radius="xl"
                                onClick={() => handleViewContact(contact)}
                              >
                                <FaEye size={16} />
                              </ActionIcon>
                            </Tooltip>

                            {contact.status !== "resolved" && (
                              <Tooltip label="Reply">
                                <ActionIcon
                                  variant="light"
                                  color="green"
                                  radius="xl"
                                  onClick={() => handleReplyContact(contact)}
                                >
                                  <FaReply size={16} />
                                </ActionIcon>
                              </Tooltip>
                            )}

                            <Tooltip label="Delete">
                              <ActionIcon
                                variant="light"
                                color="red"
                                radius="xl"
                                onClick={() => handleDeleteContact(contact)}
                              >
                                <FaTrash size={16} />
                              </ActionIcon>
                            </Tooltip>
                          </Group>
                        </Table.Td>
                      </Table.Tr>
                    ))
                  )}
                </Table.Tbody>
              </Table>
            </Box>
          </ScrollArea>
        </Paper>

        {/* ===== DETAIL MODAL ===== */}
        <Modal
          opened={showDetailModal}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedContact(null);
          }}
          title={
            <Group gap="sm">
              <FaEye size={20} color="#4f46e5" />
              <Text fw={700} size="lg">
                Contact Details
              </Text>
            </Group>
          }
          radius="xl"
          size="lg"
          centered
          overlayProps={{
            backgroundOpacity: 0.55,
            blur: 3,
          }}
        >
          {selectedContact && (
            <Stack gap="md">
              <Paper
                radius="lg"
                p="md"
                style={{
                  background: isDark ? "rgba(255,255,255,0.02)" : "#f8fafc",
                }}
              >
                <Group gap="xl" wrap="wrap">
                  <Box>
                    <Text size="xs" fw={600} c="dimmed" tt="uppercase">
                      Customer
                    </Text>
                    <Text fw={600} size="md" c={isDark ? "white" : "#0f172a"}>
                      {selectedContact.name}
                    </Text>
                  </Box>
                  <Box>
                    <Text size="xs" fw={600} c="dimmed" tt="uppercase">
                      Email
                    </Text>
                    <Text size="md" c={isDark ? "white" : "#0f172a"}>
                      {selectedContact.email}
                    </Text>
                  </Box>
                  {selectedContact.phone && (
                    <Box>
                      <Text size="xs" fw={600} c="dimmed" tt="uppercase">
                        Phone
                      </Text>
                      <Text size="md" c={isDark ? "white" : "#0f172a"}>
                        {selectedContact.phone}
                      </Text>
                    </Box>
                  )}
                  <Box>
                    <Text size="xs" fw={600} c="dimmed" tt="uppercase">
                      Status
                    </Text>
                    {getStatusBadge(selectedContact.status)}
                  </Box>
                </Group>
              </Paper>

              {selectedContact.subject && (
                <Box>
                  <Text size="xs" fw={600} c="dimmed" tt="uppercase">
                    Subject
                  </Text>
                  <Text size="md" c={isDark ? "white" : "#0f172a"}>
                    {selectedContact.subject}
                  </Text>
                </Box>
              )}

              <Box>
                <Text size="xs" fw={600} c="dimmed" tt="uppercase">
                  Message
                </Text>
                <Paper
                  radius="md"
                  p="md"
                  style={{
                    background: isDark ? "rgba(255,255,255,0.02)" : "#f1f5f9",
                    border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  }}
                >
                  <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                    {selectedContact.message}
                  </Text>
                </Paper>
              </Box>

              {selectedContact.adminResponse && (
                <Box>
                  <Text size="xs" fw={600} c="dimmed" tt="uppercase">
                    Admin Response
                  </Text>
                  <Paper
                    radius="md"
                    p="md"
                    style={{
                      background: isDark
                        ? "rgba(34, 197, 94, 0.05)"
                        : "#ecfdf5",
                      border: `1px solid ${isDark ? "rgba(34, 197, 94, 0.1)" : "rgba(34, 197, 94, 0.2)"}`,
                    }}
                  >
                    <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                      {selectedContact.adminResponse}
                    </Text>
                  </Paper>
                </Box>
              )}

              <Divider />

              <Group gap="md" wrap="wrap">
                <Box>
                  <Text size="xs" fw={600} c="dimmed">
                    Received: {formatDate(selectedContact.createdAt)}
                  </Text>
                </Box>
                {selectedContact.respondedAt && (
                  <Box>
                    <Text size="xs" fw={600} c="dimmed">
                      Responded: {formatDate(selectedContact.respondedAt)}
                    </Text>
                  </Box>
                )}
              </Group>

              <Button
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                radius="xl"
                onClick={() => {
                  setShowDetailModal(false);
                  handleReplyContact(selectedContact);
                }}
                leftSection={<FaReply size={16} />}
                disabled={selectedContact.status === "resolved"}
              >
                Reply to Customer
              </Button>
            </Stack>
          )}
        </Modal>

        {/* ===== REPLY MODAL ===== */}
        <Modal
          opened={showReplyModal}
          onClose={() => {
            setShowReplyModal(false);
            setSelectedContact(null);
            setAdminResponse("");
          }}
          title={
            <Group gap="sm">
              <FaReply size={20} color="#22c55e" />
              <Text fw={700} size="lg">
                Reply to Customer
              </Text>
            </Group>
          }
          radius="xl"
          size="lg"
          centered
          overlayProps={{
            backgroundOpacity: 0.55,
            blur: 3,
          }}
        >
          {selectedContact && (
            <Stack gap="md">
              <Paper
                radius="lg"
                p="md"
                style={{
                  background: isDark ? "rgba(255,255,255,0.02)" : "#f8fafc",
                }}
              >
                <Group gap="xl" wrap="wrap">
                  <Box>
                    <Text size="xs" fw={600} c="dimmed">
                      To
                    </Text>
                    <Text fw={600} c={isDark ? "white" : "#0f172a"}>
                      {selectedContact.name} ({selectedContact.email})
                    </Text>
                  </Box>
                  <Box>
                    <Text size="xs" fw={600} c="dimmed">
                      Subject
                    </Text>
                    <Text c={isDark ? "white" : "#0f172a"}>
                      {selectedContact.subject || "General Inquiry"}
                    </Text>
                  </Box>
                </Group>
              </Paper>

              <Box>
                <Text size="xs" fw={600} c="dimmed" mb={4}>
                  Original Message
                </Text>
                <Paper
                  radius="md"
                  p="md"
                  style={{
                    background: isDark ? "rgba(255,255,255,0.02)" : "#f1f5f9",
                    maxHeight: 100,
                    overflow: "auto",
                  }}
                >
                  <Text size="sm" c="dimmed">
                    {selectedContact.message}
                  </Text>
                </Paper>
              </Box>

              <Divider />

              <Textarea
                label="Admin Response"
                placeholder="Write your reply here..."
                value={adminResponse}
                onChange={(e) => setAdminResponse(e.target.value)}
                minRows={4}
                required
                radius="md"
                styles={{
                  label: {
                    fontWeight: 600,
                    color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                    marginBottom: 4,
                  },
                  input: {
                    borderColor: isDark ? "rgba(255,255,255,0.1)" : "#e2e8f0",
                    background: isDark ? "rgba(255,255,255,0.03)" : "white",
                    color: isDark ? "white" : "#1a1a2e",
                    "&:focus": {
                      borderColor: "#4f46e5",
                      boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.1)",
                    },
                  },
                }}
              />

              <Select
                label="Update Status"
                value={newStatus}
                onChange={setNewStatus}
                data={[
                  { value: "replied", label: "Replied" },
                  { value: "resolved", label: "Resolved" },
                ]}
                radius="md"
                styles={{
                  label: {
                    fontWeight: 600,
                    color: isDark ? "rgba(255,255,255,0.8)" : "#444",
                    marginBottom: 4,
                  },
                  input: {
                    borderColor: isDark ? "rgba(255,255,255,0.1)" : "#e2e8f0",
                    background: isDark ? "rgba(255,255,255,0.03)" : "white",
                    color: isDark ? "white" : "#1a1a2e",
                  },
                }}
              />

              <Group gap="sm">
                <Button
                  variant="subtle"
                  color="gray"
                  radius="xl"
                  onClick={() => {
                    setShowReplyModal(false);
                    setSelectedContact(null);
                    setAdminResponse("");
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="gradient"
                  gradient={{ from: "#22c55e", to: "#16a34a" }}
                  radius="xl"
                  onClick={handleUpdateStatus}
                  loading={loading}
                  leftSection={<FaPaperPlane size={16} />}
                  style={{ flex: 1 }}
                >
                  Send Reply
                </Button>
              </Group>
            </Stack>
          )}
        </Modal>

        {/* ===== DELETE MODAL ===== */}
        <Modal
          opened={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedContact(null);
          }}
          title={
            <Group gap="sm">
              <FaExclamationTriangle size={20} color="#ef4444" />
              <Text fw={700} size="lg" c="red">
                Delete Contact Message
              </Text>
            </Group>
          }
          radius="xl"
          centered
          overlayProps={{
            backgroundOpacity: 0.55,
            blur: 3,
          }}
        >
          {selectedContact && (
            <Stack gap="md">
              <Text size="sm" c="dimmed">
                Are you sure you want to delete the message from{" "}
                <Text
                  component="span"
                  fw={700}
                  c={isDark ? "white" : "#0f172a"}
                >
                  {selectedContact.name}
                </Text>
                ?
              </Text>
              <Text size="sm" c="dimmed">
                This action cannot be undone and will permanently remove this
                message from the system.
              </Text>

              <Paper
                radius="md"
                p="md"
                style={{
                  background: isDark ? "rgba(239, 68, 68, 0.05)" : "#fef2f2",
                  border: `1px solid ${isDark ? "rgba(239, 68, 68, 0.1)" : "rgba(239, 68, 68, 0.2)"}`,
                }}
              >
                <Text size="sm">
                  <strong>From:</strong> {selectedContact.name}
                </Text>
                <Text size="sm">
                  <strong>Email:</strong> {selectedContact.email}
                </Text>
                <Text size="sm">
                  <strong>Message:</strong>{" "}
                  {selectedContact.message?.substring(0, 100)}...
                </Text>
              </Paper>

              <Group gap="sm">
                <Button
                  variant="subtle"
                  color="gray"
                  radius="xl"
                  onClick={() => {
                    setShowDeleteModal(false);
                    setSelectedContact(null);
                  }}
                  style={{ flex: 1 }}
                >
                  Cancel
                </Button>
                <Button
                  variant="gradient"
                  gradient={{ from: "#ef4444", to: "#dc2626" }}
                  radius="xl"
                  onClick={handleDelete}
                  loading={loading}
                  leftSection={<FaTrash size={16} />}
                  style={{ flex: 1 }}
                >
                  Delete Message
                </Button>
              </Group>
            </Stack>
          )}
        </Modal>
      </Container>
    </Box>
  );
};

export default ManageContacts;