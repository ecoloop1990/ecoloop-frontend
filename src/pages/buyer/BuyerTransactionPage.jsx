import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  Spinner,
  Image,
  Stack,
  Text,
  Box,
  Flex,
  Tag,
} from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { Link, useSearchParams } from "react-router-dom";
import BuyerLayout from "../../components/buyer/BuyerLayout.jsx";
import Pagination from "../../components/Pagination.jsx";
import { useCreateTransaction, useMyTransactions } from "../../features/buyer/useBuyerData.js";
import { createTransactionSchema } from "../../schemas/transactionSchema.js";
import { useMemo, useState, useEffect } from "react";
import { getListingImageUrl } from "../../utils/resolveImageUrl.js";

export default function BuyerTransactionPage() {
  const [searchParams] = useSearchParams();
  const listingIdFromQuery = searchParams.get("listingId") || "";

  const { data: buyerTxData, isLoading: buyerLoading } = useMyTransactions("buyer");
  const { data: sellerTxData, isLoading: sellerLoading } = useMyTransactions("seller");
 

  const mutation = useCreateTransaction();
  const buyerTransactions = buyerTxData?.transactions || buyerTxData?.data || [];
  const sellerTransactions = sellerTxData?.transactions || sellerTxData?.data || [];

  const [tab, setTab] = useState("buyer");
  const [query, setQuery] = useState("");
  const pageSize = 7;
  const [page, setPage] = useState(1);
  const [isOpen, setIsOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm({
    resolver: zodResolver(createTransactionSchema),
    mode: "onChange",
    defaultValues: { listingId: listingIdFromQuery, quantity: 1, notes: "" },
  });

  // useEffect(() => {
  //   if (mutation.isSuccess) setIsOpen(true);
  // }, [mutation.isSuccess]);
  

  const sellerPhone = mutation.data?.transaction?.seller?.phoneNumber || "No phone number available";

  useEffect(() => {
    if (listingIdFromQuery) {
      reset((prev) => ({ ...prev, listingId: listingIdFromQuery }));
    } else {
      reset((prev) => ({ ...prev, listingId: "" }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listingIdFromQuery]);

  const activeTx = tab === "buyer" ? buyerTransactions : sellerTransactions;
  const activeLoading = tab === "buyer" ? buyerLoading : sellerLoading;

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = activeTx || [];
    const filtered = q
      ? base.filter((tx) => {
          const id = String(tx.id ?? tx._id ?? "").toLowerCase();
          const sellerName = String(tx.seller?.name ?? tx.seller?.username ?? tx.seller?.email ?? "").toLowerCase();
          const buyerName = String(tx.buyer?.name ?? tx.buyer?.username ?? tx.buyer?.email ?? "").toLowerCase();
          const status = String(tx.status ?? "").toLowerCase();
          const listingTitle = String(tx.listing?.title ?? tx.listingTitle ?? "").toLowerCase();
          return [id, sellerName, buyerName, status, listingTitle].some((s) => s.includes(q));
        })
      : base;

    return filtered.map((tx) => {
      const id = tx.id ?? tx.transactionId ?? tx._id;
      const listing = tx.listing ?? tx.item ?? {};
      const title = listing.title ?? listing.name ?? "Listing";
      const currency = (tx.currency ?? listing.currency ?? "NGN").toUpperCase();
      const price = tx.price ?? tx.offeredPrice ?? tx.totalPrice ?? tx.amount ?? listing.price ?? "";
      const priceLabel =
        price === "" || price === null || price === undefined
          ? "—"
          : currency === "NGN"
            ? `₦${Number(price).toLocaleString("en-NG")}`
            : `${price} ${currency}`;

      const quantity = tx.quantity ?? listing.quantity ?? listing.totalWeight ?? "—";
      const status = String(tx.status ?? "PENDING").toUpperCase();
      const date = tx.createdAt ?? tx.date ?? tx.created ?? tx.updatedAt ?? "";
      const buyerName = tx.buyer?.name ?? tx.buyer?.username ?? "Buyer";
      const sellerName = tx.seller?.name ?? tx.seller?.username ?? "Seller";
      const pillColor =
        status === "COMPLETED" || status === "ACCEPTED" || status === "PUBLISHED"
          ? "green"
          : status === "REJECTED" || status === "CANCELLED"
            ? "red"
            : status === "PENDING" || status === "DRAFT"
              ? "yellow"
              : "gray";

      return {
        id,
        title,
        buyerName,
        sellerName,
        quantity,
        priceLabel,
        status,
        pillColor,
        date: date ? new Date(date).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) : "—",
        listingImg: getListingImageUrl(listing, ""),
      };
    });
  }, [activeTx, query]);

  const totalCount = rows.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(page, totalPages);
  const slice = rows.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <BuyerLayout pageTitle="Transactions">
      <Flex gap={6} align="flex-start" wrap="wrap">
        <Box flex="1" minW="320px">
          <Card mb={4} bg="white" borderRadius="lg" borderWidth="1px" borderColor="gray.100">
            <CardHeader>Create Transaction</CardHeader>
            <CardBody>
              <form
                onSubmit={handleSubmit((values) => {
                  mutation.mutate(values, {
                    onSuccess: () => {
                      reset();        
                      setIsOpen(true); 
                    },
                  });
                })}
              >
                <Stack gap={3}>
                  <FormControl isInvalid={Boolean(errors.listingId)}>
                    <FormLabel>Listing ID</FormLabel>
                    <Input {...register("listingId")} disabled={Boolean(listingIdFromQuery)} />
                    <FormErrorMessage>{errors.listingId?.message}</FormErrorMessage>
                  </FormControl>
                  <FormControl isInvalid={Boolean(errors.quantity)}>
                    <FormLabel>Quantity</FormLabel>
                    <Input type="number" {...register("quantity")} />
                    <FormErrorMessage>{errors.quantity?.message}</FormErrorMessage>
                  </FormControl>
                  <FormControl>
                    <FormLabel>Notes</FormLabel>
                    <Input {...register("notes")} />
                  </FormControl>
                  <Button type="submit" disabled={!isValid} isLoading={mutation.isPending} colorScheme="green">
                    Create
                  </Button>
                </Stack>
              </form>
            </CardBody>
          </Card>
        </Box>

        <Box flex="2" minW="520px">
          <Card bg="white" borderRadius="lg" borderWidth="1px" borderColor="gray.100" p={4} mb={2}>
            <Flex gap={3} align="center" justify="space-between" wrap="wrap">
              <Stack spacing={2} w="full">
                <Text fontWeight={900}>My Transactions</Text>
                <Flex gap={2} flexWrap="wrap">
                  <Button
                    size="sm"
                    variant={tab === "buyer" ? "solid" : "outline"}
                    colorScheme="green"
                    onClick={() => {
                      setTab("buyer");
                      setPage(1);
                    }}
                  >
                    Buyer
                  </Button>
                  <Button
                    size="sm"
                    variant={tab === "seller" ? "solid" : "outline"}
                    colorScheme="green"
                    onClick={() => {
                      setTab("seller");
                      setPage(1);
                    }}
                  >
                    Seller
                  </Button>
                  <Box flex="1" />
                  <Input
                    value={query}
                    onChange={(e) => (setQuery(e.target.value), setPage(1))}
                    placeholder="Search..."
                    maxW="260px"
                  />
                </Flex>
              </Stack>
            </Flex>
          </Card>

          {activeLoading ? (
            <Spinner />
          ) : totalCount === 0 ? (
            <Box borderWidth="1px" borderColor="gray.200" bg="white" borderRadius="lg" p={6}>
              <Text fontWeight={700} mb={2}>
                No transactions found
              </Text>
              <Box height="200px" borderRadius="md" bg="gray.50" display="flex" alignItems="center" justifyContent="center">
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
                        Listing
                      </Box>
                      <Box as="th" px={4} py={3} textAlign="left">
                        {tab === "buyer" ? "Seller" : "Buyer"}
                      </Box>
                      <Box as="th" px={4} py={3} textAlign="left">
                        Quantity
                      </Box>
                      <Box as="th" px={4} py={3} textAlign="left">
                        Offered
                      </Box>
                      <Box as="th" px={4} py={3} textAlign="left">
                        Status
                      </Box>
                      <Box as="th" px={4} py={3} textAlign="left">
                        Date
                      </Box>
                      <Box as="th" px={4} py={3}>
                        Action
                      </Box>
                    </Box>
                  </Box>

                  <Box as="tbody">
                    {slice.map((r, id) => (
                      <Box as="tr" key={id} borderTopWidth="1px" borderTopColor="gray.100">
                        <Box as="td" px={4} py={3}>
                          <Flex gap={3} align="center">
                            <Image src={r?.listingImg} alt={r?.title} boxSize="44px" borderRadius="10px" objectFit="cover" />
                            <Box>
                              <Text fontWeight={900} noOfLines={1}>
                                {r?.title}
                              </Text>
                              <Text fontSize="12px" color="gray.500">
                                {r?.id}
                              </Text>
                            </Box>
                          </Flex>
                        </Box>
                        <Box as="td" px={4} py={3}>
                          <Text fontWeight={700}>{tab === "buyer" ? r?.sellerName : r?.buyerName}</Text>
                        </Box>
                        <Box as="td" px={4} py={3}>
                          <Text color="gray.600">{r?.quantity}</Text>
                        </Box>
                        <Box as="td" px={4} py={3}>
                          <Text fontWeight={900}>{r?.priceLabel}</Text>
                        </Box>
                        <Box as="td" px={4} py={3}>
                          <Tag size="sm" colorScheme={r.pillColor}>
                            {r?.status}
                          </Tag>
                        </Box>
                        <Box as="td" px={4} py={3}>
                          <Text color="gray.600">{r?.date}</Text>
                        </Box>
                        <Box as="td" px={4} py={3}>
                          <Button as={Link} to={`/buyer/transaction/${r.id}`} size="sm" variant="outline" colorScheme="green">
                            View
                          </Button>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>

              <Pagination page={safePage} pageSize={pageSize} totalCount={totalCount} onPageChange={setPage} />
            </>
          )}
        </Box>
      </Flex>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Transaction Created</ModalHeader>
          <ModalBody pb={6}>
            <Text>Seller phone number: {sellerPhone}</Text>
            <Text mt={2}>This transaction now continues offline.</Text>
          </ModalBody>
        </ModalContent>
      </Modal>
    </BuyerLayout>
  );
}
