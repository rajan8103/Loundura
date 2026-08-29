import { useEffect, useState } from "react";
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
  Image,
  Divider,
  TextInput,
  NumberInput,
  Select,
  FileInput,
  Textarea,
  useMantineTheme,
  useMantineColorScheme,
  Tooltip,
  Notification,
  Modal,
  ActionIcon,
  Card,
} from "@mantine/core";

import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaImage,
  FaTags,
  FaRupeeSign,
  FaLayerGroup,
  FaCheck,
  FaTimes,
  FaBoxOpen,
} from "react-icons/fa";

import {
  fetchServices,
  addService,
  editService,
  removeService,
} from "../../redux/slices/serviceSlice";

const categories = [
  "Men",
  "Women",
  "Shoes",
  "Blankets",
  "Curtains",
  "Dry Cleaning",
  "Ironing",
];

const ManageServices = () => {
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { services, loading, error } = useSelector((state) => state.services);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    image: null,
  });
  const [editId, setEditId] = useState(null);
  const [preview, setPreview] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  const handleChange = (field, value) => {
    if (field === "image") {
      setForm((prev) => ({ ...prev, image: value }));
      if (value) {
        setPreview(URL.createObjectURL(value));
      } else {
        setPreview("");
      }
      return;
    }
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("price", form.price);
    formData.append("category", form.category);
    if (form.image) {
      formData.append("image", form.image);
    }

    try {
      if (editId) {
        await dispatch(editService({ id: editId, data: formData })).unwrap();
        setNotification({ type: "success", message: "Service updated successfully!" });
      } else {
        await dispatch(addService(formData)).unwrap();
        setNotification({ type: "success", message: "Service added successfully!" });
      }

      dispatch(fetchServices());
      resetForm();
      setTimeout(() => setNotification(null), 3000);
    } catch (err) {
      setNotification({ type: "error", message: err.message || "Something went wrong" });
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      price: "",
      category: "",
      image: null,
    });
    setPreview("");
    setEditId(null);
  };

  const editHandler = (service) => {
    setEditId(service._id);
    setForm({
      title: service.title,
      description: service.description,
      price: service.price,
      category: service.category,
      image: null,
    });
    setPreview(service.image || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteHandler = async () => {
    if (!deleteId) return;
    await dispatch(removeService(deleteId));
    dispatch(fetchServices());
    setDeleteModalOpen(false);
    setDeleteId(null);
    setNotification({ type: "success", message: "Service deleted successfully!" });
    setTimeout(() => setNotification(null), 3000);
  };

  if (loading && services.length === 0) {
    return (
      <Center h="60vh">
        <Stack align="center" gap="md">
          <Loader size="xl" color="blue" />
          <Text size="lg" c="dimmed">Loading Services...</Text>
        </Stack>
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
                {editId ? "Update Service" : "Manage Services"}
              </Title>
              <Badge
                size="lg"
                radius="xl"
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                style={{ fontWeight: 600 }}
              >
                {services.length} Services
              </Badge>
            </Group>
            <Text size="sm" c="dimmed">
              Create and manage laundry services
            </Text>
          </Stack>

          {editId && (
            <Button
              variant="subtle"
              color="gray"
              radius="xl"
              onClick={resetForm}
              leftSection={<FaTimes size={14} />}
            >
              Cancel Edit
            </Button>
          )}
        </Group>

        {/* ===== NOTIFICATION ===== */}
        {notification && (
          <Notification
            title={notification.type === "success" ? "Success" : "Error"}
            color={notification.type === "success" ? "green" : "red"}
            onClose={() => setNotification(null)}
            mb="md"
            radius="md"
            leftSection={notification.type === "success" ? <FaCheck size={18} /> : <FaTimes size={18} />}
            style={{
              boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
            }}
          >
            {notification.message}
          </Notification>
        )}

        {/* ===== FORM ===== */}
        <Paper
          radius="xl"
          p="xl"
          mb="xl"
          style={{
            background: isDark ? "rgba(255,255,255,0.03)" : "white",
            border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            transition: "all 0.3s ease",
          }}
        >
          <form onSubmit={submitHandler}>
            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" mb="md">
              <TextInput
                label="Service Title"
                placeholder="Enter service title"
                value={form.title}
                onChange={(e) => handleChange("title", e.target.value)}
                required
                radius="md"
                size="md"
                leftSection={<FaTags size={14} />}
                styles={{
                  input: {
                    borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                    background: isDark ? "rgba(255,255,255,0.03)" : "white",
                    color: isDark ? "white" : "#1a1a2e",
                  },
                }}
              />

              <NumberInput
                label="Price (₹)"
                placeholder="Enter price"
                value={form.price}
                onChange={(value) => handleChange("price", value)}
                required
                min={0}
                radius="md"
                size="md"
                leftSection={<FaRupeeSign size={14} />}
                styles={{
                  input: {
                    borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                    background: isDark ? "rgba(255,255,255,0.03)" : "white",
                    color: isDark ? "white" : "#1a1a2e",
                  },
                }}
              />
            </SimpleGrid>

            <Select
              label="Category"
              placeholder="Select category"
              value={form.category}
              onChange={(value) => handleChange("category", value)}
              data={categories.map(c => ({ value: c, label: c }))}
              required
              radius="md"
              size="md"
              mb="md"
              leftSection={<FaLayerGroup size={14} />}
              styles={{
                input: {
                  borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  color: isDark ? "white" : "#1a1a2e",
                },
              }}
            />

            <Textarea
              label="Description"
              placeholder="Describe the service..."
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              required
              minRows={3}
              radius="md"
              size="md"
              mb="md"
              styles={{
                input: {
                  borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  color: isDark ? "white" : "#1a1a2e",
                },
              }}
            />

            <Group align="center" gap="md" wrap="wrap">
              <FileInput
                label="Upload Image"
                placeholder="Choose image..."
                accept="image/*"
                onChange={(file) => handleChange("image", file)}
                radius="md"
                size="md"
                leftSection={<FaImage size={14} />}
                style={{ flex: 1 }}
                styles={{
                  input: {
                    borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                    background: isDark ? "rgba(255,255,255,0.03)" : "white",
                    color: isDark ? "white" : "#1a1a2e",
                    cursor: "pointer",
                  },
                }}
              />

              {preview && (
                <Box style={{ position: "relative" }}>
                  <Image
                    src={preview}
                    alt="Preview"
                    width={80}
                    height={80}
                    radius="md"
                    fit="cover"
                    style={{
                      border: "2px solid rgba(79, 70, 229, 0.2)",
                    }}
                  />
                  <ActionIcon
                    color="red"
                    radius="xl"
                    variant="light"
                    size="sm"
                    style={{
                      position: "absolute",
                      top: -8,
                      right: -8,
                      border: "2px solid white",
                    }}
                    onClick={() => {
                      setPreview("");
                      setForm((prev) => ({ ...prev, image: null }));
                    }}
                  >
                    <FaTimes size={12} />
                  </ActionIcon>
                </Box>
              )}

              <Button
                type="submit"
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                radius="xl"
                size="md"
                leftSection={editId ? <FaEdit size={18} /> : <FaPlus size={18} />}
                style={{
                  padding: "0 32px",
                  height: 44,
                  boxShadow: "0 4px 20px rgba(79, 70, 229, 0.3)",
                }}
              >
                {editId ? "Update Service" : "Add Service"}
              </Button>
            </Group>
          </form>
        </Paper>

        {/* ===== SERVICES GRID ===== */}
        {error && (
          <Box mb="md">
            <Text c="red" size="sm">{typeof error === "string" ? error : error?.message || "Something went wrong"}</Text>
          </Box>
        )}

        {services.length === 0 && !loading ? (
          <Paper
            radius="xl"
            p="xl"
            ta="center"
            style={{
              background: isDark ? "rgba(255,255,255,0.03)" : "white",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
            }}
          >
            <Stack align="center" gap="sm">
              <FaBoxOpen size={48} style={{ color: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db" }} />
              <Text size="lg" fw={600} c="dimmed">No Services Found</Text>
              <Text size="sm" c="dimmed">Create your first service using the form above</Text>
            </Stack>
          </Paper>
        ) : (
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="lg">
            {services.map((service) => (
              <Card
                key={service._id}
                radius="xl"
                p={0}
                style={{
                  overflow: "hidden",
                  background: isDark ? "rgba(255,255,255,0.03)" : "white",
                  border: `1px solid ${isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"}`,
                  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(79, 70, 229, 0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <Card.Section style={{ position: "relative" }}>
                  <Image
                    src={service.image || "https://placehold.co/600x400/4f46e5/white?text=No+Image"}
                    alt={service.title}
                    height={200}
                    fit="cover"
                    style={{
                      transition: "transform 0.6s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  />

                  {/* Category Badge */}
                  <Badge
                    size="md"
                    radius="xl"
                    variant="gradient"
                    gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                    style={{
                      position: "absolute",
                      top: 12,
                      left: 12,
                      padding: "4px 14px",
                      fontWeight: 600,
                      boxShadow: "0 4px 15px rgba(79, 70, 229, 0.3)",
                    }}
                  >
                    {service.category}
                  </Badge>

                  {/* Price Badge */}
                  <Badge
                    size="lg"
                    radius="xl"
                    variant="white"
                    style={{
                      position: "absolute",
                      bottom: 12,
                      right: 12,
                      padding: "6px 16px",
                      fontSize: 16,
                      fontWeight: 700,
                      color: "#4f46e5",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                    }}
                  >
                    ₹{service.price}
                  </Badge>
                </Card.Section>

                <Box p="md">
                  <Title
                    order={3}
                    style={{
                      fontSize: "clamp(16px, 1.2vw, 20px)",
                      fontWeight: 700,
                      color: isDark ? "white" : "#1a1a2e",
                      marginBottom: 6,
                    }}
                  >
                    {service.title}
                  </Title>

                  <Text
                    size="sm"
                    c={isDark ? "gray.5" : "gray.6"}
                    style={{
                      fontSize: "clamp(12px, 0.85vw, 14px)",
                      lineHeight: 1.6,
                      marginBottom: 12,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {service.description}
                  </Text>

                  <Divider mb="md" />

                  <Group justify="space-between">
                    <Badge
                      size="sm"
                      radius="xl"
                      variant="light"
                      color="blue"
                    >
                      {service.category}
                    </Badge>

                    <Group gap="xs">
                      <Tooltip label="Edit Service">
                        <ActionIcon
                          color="blue"
                          radius="xl"
                          variant="light"
                          size="lg"
                          onClick={() => editHandler(service)}
                        >
                          <FaEdit size={16} />
                        </ActionIcon>
                      </Tooltip>

                      <Tooltip label="Delete Service">
                        <ActionIcon
                          color="red"
                          radius="xl"
                          variant="light"
                          size="lg"
                          onClick={() => {
                            setDeleteId(service._id);
                            setDeleteModalOpen(true);
                          }}
                        >
                          <FaTrash size={16} />
                        </ActionIcon>
                      </Tooltip>
                    </Group>
                  </Group>
                </Box>
              </Card>
            ))}
          </SimpleGrid>
        )}

        {/* ===== DELETE MODAL ===== */}
        <Modal
          opened={deleteModalOpen}
          onClose={() => setDeleteModalOpen(false)}
          title="Delete Service"
          radius="lg"
          centered
          overlayProps={{
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
          }}
        >
          <Stack gap="md">
            <Text size="sm" c="dimmed">
              Are you sure you want to delete this service? This action cannot be undone.
            </Text>
            <Group justify="flex-end">
              <Button
                variant="default"
                radius="xl"
                onClick={() => setDeleteModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                color="red"
                radius="xl"
                onClick={deleteHandler}
                leftSection={<FaTrash size={18} />}
              >
                Delete Service
              </Button>
            </Group>
          </Stack>
        </Modal>

        {/* ===== FOOTER ===== */}
        <Divider my="xl" />
        <Group justify="space-between" wrap="wrap">
          <Text size="xs" c="dimmed">
            Manage all laundry services efficiently
          </Text>
          <Text size="xs" c="dimmed">
            Total Services: {services.length}
          </Text>
        </Group>

      </Container>
    </Box>
  );
};

export default ManageServices;