import { useSellerTransactions } from "../../features/seller/useSellerData.js";
import SellerLayout from "../../components/seller/SellerLayout.jsx";
import { Box, Button, Card, Flex, Image, Input, Skeleton, Stack, Tag, Text } from "@chakra-ui/react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import DataSkeleton from "../../components/DataSkeleton.jsx";
import Pagination from "../../components/Pagination.jsx";
import { getListingImageUrl } from "../../utils/resolveImageUrl.js";

export default function SellerTransactionPage() {
  const { data, isLoading } = useSellerTransactions();
  const transactions = data?.transactions || data?.data || [];

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 7;

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? transactions.filter((tx) => {
          const listingTitle = String(tx.listing?.title ?? tx.listingTitle ?? "").toLowerCase();
          const buyerName = String(tx.buyer?.name ?? tx.buyer?.username ?? "").toLowerCase();
          const status = String(tx.status ?? "").toLowerCase();
          const id = String(tx.id ?? "").toLowerCase();
          return [listingTitle, buyerName, status, id].some((s) => s.includes(q));
        })
      : transactions;

    return filtered.map((tx) => {
      const id = tx.id ?? tx.transactionId ?? tx._id;
      const listing = tx.listing ?? tx.item ?? {};
      const title = listing.title ?? listing.name ?? listing.materialType ?? "Listing";
      const img = getListingImageUrl(listing, "");
      const quantity = tx.quantity ?? listing.quantity ?? listing.totalWeight ?? "";
      const price = tx.price ?? tx.offeredPrice ?? tx.totalPrice ?? tx.amount ?? listing.price ?? "";
      const currency = (tx.currency ?? listing.currency ?? "NGN").toUpperCase();
      const priceLabel =
        price === "" || price === null || price === undefined
          ? "—"
          : currency === "NGN"
            ? `₦${Number(price).toLocaleString("en-NG")}`
            : `${Number(price).toLocaleString()} ${currency}`;
      const date = tx.createdAt ?? tx.date ?? tx.created ?? tx.updatedAt;
      const status = tx.status ?? "PENDING";
      const statusUpper = String(status).toUpperCase();
      const pillColor =
        statusUpper === "ACCEPTED" || statusUpper === "COMPLETED" || statusUpper === "PUBLISHED"
          ? "green"
          : statusUpper === "REJECTED" || statusUpper === "CANCELLED"
            ? "red"
            : statusUpper === "PENDING" || statusUpper === "DRAFT"
              ? "yellow"
              : "gray";

      return {
        id,
        listingTitle: title,
        listingImg: img,
        buyerName: tx.buyer?.name ?? tx.buyer?.username ?? "Buyer",
        quantity,
        priceLabel,
        statusUpper,
        statusRaw: status,
        date: date ? new Date(date).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) : "—",
        pillColor,
      };
    });
  }, [transactions, query]);

  const totalCount = rows.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(page, totalPages);
  const slice = rows.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <SellerLayout pageTitle="Transactions">
      <Card bg="white" borderRadius="lg" p={4} mb={4}>
        <Flex gap={3} wrap="wrap" align="center">
          <Input value={query} onChange={(e) => (setQuery(e.target.value), setPage(1))} placeholder="Search transactions..." maxW="420px" />
          <Button variant="outline">Export Results</Button>
        </Flex>
      </Card>

      {isLoading ? (
        <DataSkeleton />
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
            <Box as="table" width="100%" minW="860px">
              <Box as="thead" bg="gray.50">
                <Box as="tr">
                  <Box as="th" px={4} py={3} textAlign="left">
                    Listing
                  </Box>
                  <Box as="th" px={4} py={3} textAlign="left">
                    Buyer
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
                {slice.map((r) => (
                  <Box as="tr" key={r.id} borderTopWidth="1px" borderTopColor="gray.100">
                    <Box as="td" px={4} py={3}>
                      <Flex gap={3} align="center">
                        <Image src={r.listingImg || steelScrapImgFallback} alt={r.listingTitle} boxSize="44px" borderRadius="10px" objectFit="cover" />
                        <Box>
                          <Text fontWeight={800} noOfLines={1}>
                            {r.listingTitle}
                          </Text>
                          <Text fontSize="12px" color="gray.500">
                            {r.id}
                          </Text>
                        </Box>
                      </Flex>
                    </Box>
                    <Box as="td" px={4} py={3}>
                      <Text fontWeight={700}>{r.buyerName}</Text>
                    </Box>
                    <Box as="td" px={4} py={3}>
                      <Text color="gray.600">{r.quantity || "—"}</Text>
                    </Box>
                    <Box as="td" px={4} py={3}>
                      <Text fontWeight={800}>{r.priceLabel}</Text>
                    </Box>
                    <Box as="td" px={4} py={3}>
                      <Tag size="sm" colorScheme={r.pillColor}>
                        {r.statusUpper}
                      </Tag>
                    </Box>
                    <Box as="td" px={4} py={3}>
                      <Text color="gray.600">{r.date}</Text>
                    </Box>
                    <Box as="td" px={4} py={3}>
                      <Button as={Link} to={`/seller/transaction/${r.id}`} size="sm" colorScheme="green" variant="outline">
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
    </SellerLayout>
  );
}

const steelScrapImgFallback =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
