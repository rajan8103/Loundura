import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Container,
  Grid,
  Card,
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
  TextInput,
  Textarea,
  NumberInput,
  FileInput,
  Image,
  Divider,
  useMantineTheme,
  useMantineColorScheme,
  Modal,
  ActionIcon,
  Tooltip,
  Notification,
} from "@mantine/core";

import {
  IconPlus,
  IconEdit,
  IconTrash,
  IconDiscount,
  IconPhoto,
  IconX,
  IconCheck,
} from "@tabler/icons-react";

import {
  fetchOffers,
  createOffer,
  updateOffer,
  deleteOffer,
} from "../../redux/slices/offerSlice";

const ManageOffers = () => {
  const dispatch = useDispatch();
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === "dark";

  const { offers, loading, error } = useSelector((state) => state.offers);

  const [preview, setPreview] = useState("");
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    discount: "",
    image: null,
  });

  useEffect(() => {
    dispatch(fetchOffers());
  }, [dispatch]);

  const handleChange = (field, value) => {
    if (field === "image") {
      if (value) {
        setPreview(URL.createObjectURL(value));
      } else {
        setPreview("");
      }
      setForm((prev) => ({ ...prev, image: value }));
      return;
    }
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("discount", form.discount);
    if (form.image) {
      formData.append("image", form.image);
    }

    try {
      if (editId) {
        await dispatch(updateOffer({ id: editId, formData }));
        setNotification({ type: "success", message: "Offer updated successfully!" });
      } else {
        await dispatch(createOffer(formData));
        setNotification({ type: "success", message: "Offer created successfully!" });
      }

      dispatch(fetchOffers());
      resetForm();
    } catch (err) {
      setNotification({ type: "error", message: err.message || "Something went wrong" });
    }
  };

  const resetForm = () => {
    setEditId(null);
    setPreview("");
    setForm({
      title: "",
      description: "",
      discount: "",
      image: null,
    });
  };

  const editHandler = (offer) => {
    setEditId(offer._id);
    setForm({
      title: offer.title,
      description: offer.description,
      discount: offer.discount,
      image: null,
    });
    setPreview(offer.image);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteHandler = async () => {
    if (!deleteId) return;
    await dispatch(deleteOffer(deleteId));
    dispatch(fetchOffers());
    setDeleteModalOpen(false);
    setDeleteId(null);
    setNotification({ type: "success", message: "Offer deleted successfully!" });
  };

  if (loading && offers.length === 0) {
    return (
      <Center h="60vh">
        <Stack align="center" gap="md">
          <Loader size="xl" color="blue" />
          <Text size="lg" c="dimmed">Loading Offers...</Text>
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
                Manage Offers
              </Title>
              <Badge
                size="lg"
                radius="xl"
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                style={{ fontWeight: 600 }}
              >
                {offers.length} Offers
              </Badge>
            </Group>
            <Text size="sm" c="dimmed">
              Create and manage promotional offers for your laundry services
            </Text>
          </Stack>

          <Button
            variant="gradient"
            gradient={{ from: "#4f46e5", to: "#7c3aed" }}
            radius="xl"
            leftSection={<IconPlus size={18} />}
            onClick={() => {
              resetForm();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            style={{
              boxShadow: "0 4px 20px rgba(79, 70, 229, 0.3)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 30px rgba(79, 70, 229, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(79, 70, 229, 0.3)";
            }}
          >
            New Offer
          </Button>
        </Group>

        {/* ===== NOTIFICATION ===== */}
        {notification && (
          <Notification
            title={notification.type === "success" ? "Success" : "Error"}
            color={notification.type === "success" ? "green" : "red"}
            onClose={() => setNotification(null)}
            mb="md"
            radius="md"
            leftSection={notification.type === "success" ? <IconCheck size={18} /> : <IconX size={18} />}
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
            <Group gap="md" mb="md" align="flex-end">
              <Box style={{ flex: 1 }}>
                <TextInput
                  label="Offer Title"
                  placeholder="Enter offer title"
                  value={form.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                  required
                  radius="md"
                  size="md"
                  styles={{
                    input: {
                      borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                      background: isDark ? "rgba(255,255,255,0.03)" : "white",
                      color: isDark ? "white" : "#1a1a2e",
                    },
                  }}
                />
              </Box>

              <Box style={{ width: 150 }}>
                <NumberInput
                  label="Discount %"
                  placeholder="30"
                  value={form.discount}
                  onChange={(value) => handleChange("discount", value)}
                  required
                  min={0}
                  max={100}
                  radius="md"
                  size="md"
                  leftSection={<IconDiscount size={16} />}
                  styles={{
                    input: {
                      borderColor: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db",
                      background: isDark ? "rgba(255,255,255,0.03)" : "white",
                      color: isDark ? "white" : "#1a1a2e",
                    },
                  }}
                />
              </Box>
            </Group>

            <Textarea
              label="Description"
              placeholder="Describe the offer details..."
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
                leftSection={<IconPhoto size={16} />}
                style={{ width: 300 }}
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
                    width={100}
                    height={100}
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
                    <IconX size={12} />
                  </ActionIcon>
                </Box>
              )}

              <Button
                type="submit"
                variant="gradient"
                gradient={{ from: "#4f46e5", to: "#7c3aed" }}
                radius="xl"
                size="md"
                leftSection={editId ? <IconEdit size={18} /> : <IconPlus size={18} />}
                style={{
                  padding: "0 32px",
                  height: 44,
                  boxShadow: "0 4px 20px rgba(79, 70, 229, 0.3)",
                }}
              >
                {editId ? "Update Offer" : "Add Offer"}
              </Button>

              {editId && (
                <Button
                  variant="subtle"
                  color="gray"
                  radius="xl"
                  size="md"
                  onClick={resetForm}
                >
                  Cancel Edit
                </Button>
              )}
            </Group>
          </form>
        </Paper>

        {/* ===== OFFERS GRID ===== */}
        {error && (
          <Box mb="md">
            <Text c="red" size="sm">{error}</Text>
          </Box>
        )}

        {offers.length === 0 && !loading ? (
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
              <IconDiscount size={48} style={{ color: isDark ? "rgba(255,255,255,0.1)" : "#d1d5db" }} />
              <Text size="lg" fw={600} c="dimmed">No Offers Found</Text>
              <Text size="sm" c="dimmed">Create your first offer using the form above</Text>
            </Stack>
          </Paper>
        ) : (
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
            {offers.map((offer) => (
              <Card
                key={offer._id}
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
                    src={offer.image || "https://placehold.co/600x400/4f46e5/white?text=No+Image"}
                    alt={offer.title}
                    height={220}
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

                  {/* Discount Badge */}
                  <Badge
                    size="xl"
                    radius="xl"
                    variant="gradient"
                    gradient={{ from: "#f59e0b", to: "#ef4444" }}
                    style={{
                      position: "absolute",
                      top: 16,
                      right: 16,
                      padding: "8px 20px",
                      fontSize: 18,
                      fontWeight: 800,
                      boxShadow: "0 4px 20px rgba(245, 158, 11, 0.4)",
                    }}
                  >
                    {offer.discount}% OFF
                  </Badge>
                </Card.Section>

                <Box p="md">
                  <Title
                    order={3}
                    style={{
                      fontSize: "clamp(18px, 1.3vw, 22px)",
                      fontWeight: 700,
                      color: isDark ? "white" : "#1a1a2e",
                      marginBottom: 6,
                    }}
                  >
                    {offer.title}
                  </Title>

                  <Text
                    size="sm"
                    c={isDark ? "gray.5" : "gray.6"}
                    style={{
                      fontSize: "clamp(13px, 0.9vw, 14px)",
                      lineHeight: 1.7,
                      marginBottom: 16,
                    }}
                  >
                    {offer.description}
                  </Text>

                  <Divider mb="md" />

                  <Group justify="space-between">
                    <Badge
                      size="md"
                      radius="xl"
                      variant="light"
                      color="green"
                      leftSection={<IconDiscount size={14} />}
                    >
                      {offer.discount}% Discount
                    </Badge>

                    <Group gap="xs">
                      <Tooltip label="Edit Offer">
                        <ActionIcon
                          color="blue"
                          radius="xl"
                          variant="light"
                          size="lg"
                          onClick={() => editHandler(offer)}
                        >
                          <IconEdit size={18} />
                        </ActionIcon>
                      </Tooltip>

                      <Tooltip label="Delete Offer">
                        <ActionIcon
                          color="red"
                          radius="xl"
                          variant="light"
                          size="lg"
                          onClick={() => {
                            setDeleteId(offer._id);
                            setDeleteModalOpen(true);
                          }}
                        >
                          <IconTrash size={18} />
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
          title="Delete Offer"
          radius="lg"
          centered
          overlayProps={{
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(4px)",
          }}
        >
          <Stack gap="md">
            <Text size="sm" c="dimmed">
              Are you sure you want to delete this offer? This action cannot be undone.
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
                leftSection={<IconTrash size={18} />}
              >
                Delete Offer
              </Button>
            </Group>
          </Stack>
        </Modal>

        {/* ===== FOOTER ===== */}
        <Divider my="xl" />
        <Group justify="space-between" wrap="wrap">
          <Text size="xs" c="dimmed">
            Manage your promotional offers efficiently
          </Text>
          <Text size="xs" c="dimmed">
            Total Offers: {offers.length}
          </Text>
        </Group>

      </Container>
    </Box>
  );
};

export default ManageOffers;