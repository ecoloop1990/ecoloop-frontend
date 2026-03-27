import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  Card,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Select,
  SimpleGrid,
  Stack,
  Tag,
  Text,
  Image,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
} from "@chakra-ui/react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import SellerLayout from "../../components/seller/SellerLayout.jsx";
import Pagination from "../../components/Pagination.jsx";
import DataSkeleton from "../../components/DataSkeleton.jsx";
import {
  useCreateAiListing,
  useCreateManualListing,
  useMyListings,
  useUpdateListingStatus,
} from "../../features/seller/useSellerData.js";
import { createAiListingSchema, createManualListingSchema } from "../../schemas/listingSchema.js";
import { getListingImageUrl } from "../../utils/resolveImageUrl.js";
import steelScrapImg from "../../assets/inventory/steel-scrap.png";

function fileFromInput(fileList) {
  return fileList && fileList.length > 0 ? fileList[0] : undefined;
}

const pageSize = 7;

function statusPill(status) {
  const s = String(status ?? "").toUpperCase();
  if (s === "PUBLISHED" || s === "ACTIVE") return { label: "ACTIVE", color: "green" };
  if (s === "DRAFT" || s === "PENDING") return { label: "PENDING", color: "yellow" };
  if (s === "COMPLETED") return { label: "COMPLETED", color: "blue" };
  if (s === "CANCELLED") return { label: "CANCELLED", color: "red" };
  return { label: s || "—", color: "gray" };
}

export default function SellerListingsPage() {
  const { data, isLoading } = useMyListings();
  const listings = data?.listings || data?.data || [];
  const manualMutation = useCreateManualListing();
  const aiMutation = useCreateAiListing();
  const statusMutation = useUpdateListingStatus();

  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [page, setPage] = useState(1);

  const [createOpen, setCreateOpen] = useState(false);
  const [createType, setCreateType] = useState("manual");
  const [createHoverOpen, setCreateHoverOpen] = useState(false);

  const openCreate = (type) => {
    setCreateType(type);
    setCreateOpen(true);
  };

  const manualForm = useForm({
    resolver: zodResolver(createManualListingSchema),
    mode: "onChange",
    defaultValues: {
      currency: "NGN",
      materialType: "PLASTIC",
      quantity: 1,
      unit: "kg",
      price: 0,
      state: "Lagos",
      title: "",
      description: "",
      location: "Lagos",
      notes: "",
    },
  });
  const aiForm = useForm({
    resolver: zodResolver(createAiListingSchema),
    mode: "onChange",
    defaultValues: {
      currency: "NGN",
      title: "",
      price: 0,
      state: "Lagos",
      description: "",
      location: "Lagos",
      notes: "",
    },
  });

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const status = filterStatus ? String(filterStatus).toUpperCase() : "";
    return listings
      .filter((l) => {
        if (!q) return true;
        const hay = `${l.title ?? ""} ${l.materialType ?? ""} ${l.status ?? ""}`.toLowerCase();
        return hay.includes(q);
      })
      .filter((l) => {
        if (!status) return true;
        const s = String(l.status ?? "").toUpperCase();
        if (status === "ACTIVE") return s === "ACTIVE" || s === "PUBLISHED";
        if (status === "PENDING") return s === "PENDING" || s === "DRAFT";
        return s === status;
      })
      .map((l) => ({
        id: l.id ?? l._id,
        title: l.title ?? l.name ?? "—",
        category: l.materialType ?? "—",
        quantity: `${l.quantity ?? l.totalWeight ?? "—"} ${l.unit ?? ""}`.trim(),
        price: `${l.currency ?? "NGN"} ${l.price ?? "—"}`.trim(),
        status: l.status ?? "—",
        createdAt: l.createdAt ?? l.updatedAt ?? "",
        img: getListingImageUrl(l, steelScrapImg),
      }));
  }, [listings, query, filterStatus]);

  const totalCount = rows.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(page, totalPages);
  const slice = rows.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <SellerLayout pageTitle="Listings">
      <Card bg="white" borderRadius="lg" p={4} mb={4} borderWidth="1px" borderColor="gray.100">
        <Flex gap={3} align="center" justify="space-between" wrap="wrap">
          <Flex gap={3} align="center" wrap="wrap">
            <Input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search your listings..."
              maxW="420px"
              bg="white"
            />
            <Select
              w="220px"
              bg="white"
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All Status</option>
              <option value="ACTIVE">ACTIVE</option>
              <option value="PENDING">PENDING</option>
              <option value="COMPLETED">COMPLETED</option>
              <option value="CANCELLED">CANCELLED</option>
            </Select>
          </Flex>

          <Box position="relative" onMouseEnter={() => setCreateHoverOpen(true)} onMouseLeave={() => setCreateHoverOpen(false)}>
            <Button colorScheme="green" variant="solid">
              Create New Listing
            </Button>
            {createHoverOpen ? (
              <Box
                position="absolute"
                right={0}
                top="calc(100% + 3px)"
                w="220px"
                bg="white"
                borderWidth="1px"
                borderColor="gray.100"
                borderRadius="12px"
                boxShadow="lg"
                p={2}
                zIndex={10}
              >
                <Button width="100%" variant="outline" colorScheme="green" mb={2} onClick={() => openCreate("ai")}>
                  AI
                </Button>
                <Button width="100%" variant="outline" colorScheme="green" onClick={() => openCreate("manual")}>
                  Manual
                </Button>
              </Box>
            ) : null}
          </Box>
        </Flex>
      </Card>

      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} size="lg">
        <ModalOverlay />
        <ModalContent maxW="720px">
          <ModalHeader>{createType === "ai" ? "Create Listing (AI)" : "Create Listing (Manual)"}</ModalHeader>
          <ModalBody>
            {createType === "manual" ? (
              <Box
                as="form"
                onSubmit={manualForm.handleSubmit((values) =>
                  manualMutation.mutate(
                    { ...values, image: fileFromInput(values.image) },
                    {
                      onSuccess: () => {
                        setCreateOpen(false);       
                        manualForm.reset();         
                      },
                    }
                  )
                )}
              >
                <Stack spacing={3}>
                  <FormControl isInvalid={Boolean(manualForm.formState.errors.title)}>
                    <FormLabel>Title *</FormLabel>
                    <Input
                      {...manualForm.register("title")}
                      placeholder="Waste bale for AI analysis"
                    />
                    <FormErrorMessage>
                      {manualForm.formState.errors.title?.message}
                    </FormErrorMessage>
                  </FormControl>

                  <FormControl isInvalid={Boolean(manualForm.formState.errors.image)}>
                    <FormLabel>Image *</FormLabel>
                    <Input type="file" accept="image/*" {...manualForm.register("image")} />
                    <FormErrorMessage>
                      {manualForm.formState.errors.image?.message}
                    </FormErrorMessage>
                  </FormControl>

                  <FormControl isInvalid={Boolean(manualForm.formState.errors.description)}>
                    <FormLabel>Description</FormLabel>
                    <Input
                      {...manualForm.register("description")}
                      placeholder="Mixed recyclable materials"
                    />
                    <FormErrorMessage>
                      {manualForm.formState.errors.description?.message}
                    </FormErrorMessage>
                  </FormControl>

                  <FormControl>
                    <FormLabel>Material Type *</FormLabel>
                    <Select defaultValue="PLASTIC" {...manualForm.register("materialType")}>
                      <option value="WOOD">WOOD</option>
                      <option value="METAL">METAL</option>
                      <option value="PLASTIC">PLASTIC</option>
                      <option value="GLASS">GLASS</option>
                      <option value="CARDBOARD">CARDBOARD</option>
                      <option value="BIODEGRADABLE">BIODEGRADABLE</option>
                    </Select>
                  </FormControl>

                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={3}>
                    <FormControl isInvalid={Boolean(manualForm.formState.errors.quantity)}>
                      <FormLabel>Quantity *</FormLabel>
                      <Input type="number" {...manualForm.register("quantity")} />
                      <FormErrorMessage>
                        {manualForm.formState.errors.quantity?.message}
                      </FormErrorMessage>
                    </FormControl>
                    <FormControl isInvalid={Boolean(manualForm.formState.errors.unit)}>
                      <FormLabel>Unit *</FormLabel>
                      <Input {...manualForm.register("unit")} />
                      <FormErrorMessage>
                        {manualForm.formState.errors.unit?.message}
                      </FormErrorMessage>
                    </FormControl>
                  </SimpleGrid>

                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={3}>
                    <FormControl isInvalid={Boolean(manualForm.formState.errors.price)}>
                      <FormLabel>Price *</FormLabel>
                      <Input type="number" {...manualForm.register("price")} />
                      <FormErrorMessage>
                        {manualForm.formState.errors.price?.message}
                      </FormErrorMessage>
                    </FormControl>

                    <FormControl>
                      <FormLabel>Currency *</FormLabel>
                      <Input value="NGN" isDisabled />
                      <Input type="hidden" value="NGN" {...manualForm.register("currency")} />
                    </FormControl>
                  </SimpleGrid>

                  <FormControl>
                    <FormLabel>State *</FormLabel>
                    <Input value="Lagos" isDisabled />
                    <Input type="hidden" value="Lagos" {...manualForm.register("state")} />
                  </FormControl>

                  <FormControl isInvalid={Boolean(manualForm.formState.errors.location)}>
                    <FormLabel>Location *</FormLabel>
                    <Input {...manualForm.register("location")} />
                    <FormErrorMessage>
                      {manualForm.formState.errors.location?.message}
                    </FormErrorMessage>
                  </FormControl>

                  <FormControl>
                    <FormLabel>Notes (optional)</FormLabel>
                    <Input {...manualForm.register("notes")} />
                  </FormControl>

                  <Button
                    type="submit"
                    colorScheme="green"
                    isLoading={manualMutation.isPending}
                    disabled={!manualForm.formState.isValid}
                  >
                    Submit Manual
                  </Button>
                </Stack>
              </Box>
            ) : (
              <Box
                as="form"
                onSubmit={aiForm.handleSubmit((values) =>
                  aiMutation.mutate(
                    { ...values, image: fileFromInput(values.image) },
                    {
                      onSuccess: () => {
                        setCreateOpen(false);     
                        aiForm.reset();           
                      },
                    }
                  )
                )}
              >
                <Stack spacing={3}>
                  <FormControl isInvalid={Boolean(aiForm.formState.errors.title)}>
                    <FormLabel>Title *</FormLabel>
                    <Input {...aiForm.register("title")} />
                    <FormErrorMessage>
                      {aiForm.formState.errors.title?.message}
                    </FormErrorMessage>
                  </FormControl>

                  <FormControl isInvalid={Boolean(aiForm.formState.errors.image)}>
                    <FormLabel>Image *</FormLabel>
                    <Input type="file" accept="image/*" {...aiForm.register("image")} />
                    <FormErrorMessage>
                      {aiForm.formState.errors.image?.message}
                    </FormErrorMessage>
                  </FormControl>

                  <FormControl isInvalid={Boolean(aiForm.formState.errors.description)}>
                    <FormLabel>Description *</FormLabel>
                    <Input {...aiForm.register("description")} />
                    <FormErrorMessage>
                      {aiForm.formState.errors.description?.message}
                    </FormErrorMessage>
                  </FormControl>

                  <SimpleGrid columns={{ base: 1, md: 2 }} gap={3}>
                    <FormControl isInvalid={Boolean(aiForm.formState.errors.price)}>
                      <FormLabel>Price *</FormLabel>
                      <Input type="number" {...aiForm.register("price")} />
                      <FormErrorMessage>
                        {aiForm.formState.errors.price?.message}
                      </FormErrorMessage>
                    </FormControl>
                    <FormControl>
                      <FormLabel>Currency *</FormLabel>
                      <Input value="NGN" isDisabled />
                      <Input type="hidden" value="NGN" {...aiForm.register("currency")} />
                    </FormControl>
                  </SimpleGrid>

                  <FormControl>
                    <FormLabel>State *</FormLabel>
                    <Input value="Lagos" isDisabled />
                    <Input type="hidden" value="Lagos" {...aiForm.register("state")} />
                  </FormControl>

                  <FormControl isInvalid={Boolean(aiForm.formState.errors.location)}>
                    <FormLabel>Location *</FormLabel>
                    <Input {...aiForm.register("location")} />
                    <FormErrorMessage>
                      {aiForm.formState.errors.location?.message}
                    </FormErrorMessage>
                  </FormControl>

                  <FormControl>
                    <FormLabel>Notes (optional)</FormLabel>
                    <Input {...aiForm.register("notes")} />
                  </FormControl>

                  <Button
                    type="submit"
                    colorScheme="green"
                    iaLoading={aiMutation.isPending}
                    disabled={!aiForm.formState.isValid}
                  >
                    Submit AI
                  </Button>
                </Stack>
              </Box>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>

      {isLoading ? (
        <DataSkeleton />
      ) : totalCount === 0 ? (
        <Box borderWidth="1px" borderColor="gray.200" bg="white" borderRadius="lg" p={6}>
          <Text fontWeight={700} mb={2}>
            No listings found
          </Text>
          <Box height="240px" borderRadius="md" bg="gray.50" display="flex" alignItems="center" justifyContent="center">
            <Text color="gray.500">Empty state image slot</Text>
          </Box>
        </Box>
      ) : (
        <>
          <Box overflowX="auto" bg="white" borderRadius="lg" borderWidth="1px" borderColor="gray.100">
            <Box as="table" width="100%" minW="980px">
              <Box as="thead" bg="gray.50">
                <Box as="tr">
                  <Box as="th" px={4} py={3} textAlign="left">
                    Item
                  </Box>
                  <Box as="th" px={4} py={3} textAlign="left">
                    Category
                  </Box>
                  <Box as="th" px={4} py={3} textAlign="left">
                    Quantity
                  </Box>
                  <Box as="th" px={4} py={3} textAlign="left">
                    Price
                  </Box>
                  <Box as="th" px={4} py={3} textAlign="left">
                    Status
                  </Box>
                  <Box as="th" px={4} py={3} textAlign="left">
                    Created
                  </Box>
                  <Box as="th" px={4} py={3} textAlign="left">
                    Actions
                  </Box>
                </Box>
              </Box>
              <Box as="tbody">
                {slice.map((r) => {
                  const sp = statusPill(r.status);
                  return (
                    <Box as="tr" key={r.id} borderTopWidth="1px" borderTopColor="gray.100">
                      <Box as="td" px={4} py={3}>
                        <Flex gap={3} align="center">
                          <Image src={r.img || steelScrapImg} alt={r.title} boxSize="44px" borderRadius="10px" objectFit="cover" />
                          <Box>
                            <Text fontWeight={900} noOfLines={1}>
                              {r.title}
                            </Text>
                            <Text fontSize="12px" color="gray.500">
                              {r.id}
                            </Text>
                          </Box>
                        </Flex>
                      </Box>
                      <Box as="td" px={4} py={3}>
                        <Text color="gray.600">{r.category}</Text>
                      </Box>
                      <Box as="td" px={4} py={3}>
                        <Text color="gray.600">{r.quantity}</Text>
                      </Box>
                      <Box as="td" px={4} py={3}>
                        <Text fontWeight={900}>{r.price}</Text>
                      </Box>
                      <Box as="td" px={4} py={3}>
                        <Tag size="sm" colorScheme={sp.color}>
                          {sp.label}
                        </Tag>
                      </Box>
                      <Box as="td" px={4} py={3}>
                        <Text color="gray.600">
                          {r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) : "—"}
                        </Text>
                      </Box>
                      <Box as="td" px={4} py={3}>
                        <Flex gap={2} align="center" wrap="wrap">
                          <Button as={Link} to={`/seller/listing/${r.id}`} size="sm" variant="outline" colorScheme="green">
                            View
                          </Button>
                          <Select
                            size="sm"
                            width="140px"
                            value={r.status === "PUBLISHED" ? "ACTIVE" : r.status === "DRAFT" ? "PENDING" : r.status}
                            onChange={(e) => statusMutation.mutate({ id: r.id, status: e.target.value })}
                          >
                            <option value="ACTIVE">ACTIVE</option>
                            <option value="PENDING">PENDING</option>
                            <option value="COMPLETED">COMPLETED</option>
                            <option value="CANCELLED">CANCELLED</option>
                          </Select>
                        </Flex>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          </Box>

          <Pagination page={safePage} pageSize={pageSize} totalCount={totalCount} onPageChange={setPage} />
        </>
      )}
    </SellerLayout>
  );
}
