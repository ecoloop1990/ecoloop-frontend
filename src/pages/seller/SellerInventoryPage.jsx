import { Box, Button, Card, CardBody, Flex, Grid, Image, Input, Skeleton, Stack, Text } from "@chakra-ui/react";
import { useMemo, useState } from "react";
import { useMyListings } from "../../features/seller/useSellerData.js";
import SellerLayout from "../../components/seller/SellerLayout.jsx";
import Pagination from "../../components/Pagination.jsx";
import { getListingImageUrl } from "../../utils/resolveImageUrl.js";
import steelScrapImg from "../../assets/inventory/steel-scrap.png";
import hdpePlasticImg from "../../assets/inventory/hdpe-plastic.png";
import cardboardBoxesImg from "../../assets/inventory/cardboard-boxes.png";
import woodPalletsImg from "../../assets/inventory/wood-pallets.png";
import glassBottlesImg from "../../assets/inventory/glass-bottles.png";
import { Link } from "react-router-dom";

const pageSize = 6;

const materialImageMap = {
  METAL: steelScrapImg,
  PLASTIC: hdpePlasticImg,
  CARDBOARD: cardboardBoxesImg,
  WOOD: woodPalletsImg,
  GLASS: glassBottlesImg,
  BIODEGRADABLE: woodPalletsImg,
};

function statusToPill(status) {
  const s = String(status ?? "").toUpperCase();
  if (s === "PUBLISHED" || s === "ACTIVE") return { label: "Active", color: "green" };
  if (s === "DRAFT" || s === "PENDING") return { label: "Pending", color: "yellow" };
  if (s === "COMPLETED") return { label: "Completed", color: "blue" };
  if (s === "CANCELLED") return { label: "Cancelled", color: "red" };
  return { label: s || "Unknown", color: "gray" };
}

function formatPrice(listing) {
  const currency = (listing?.currency || "NGN").toUpperCase();
  const price = Number(listing?.price ?? 0);
  if (!Number.isFinite(price)) return "—";
  const formatted = currency === "NGN" ? `₦${price.toLocaleString("en-NG")}` : `${price.toLocaleString()} ${currency}`;
  return formatted;
}

function formatQuantity(listing) {
  const unit = listing?.unit || "kg";
  const qty = listing?.quantity ?? listing?.totalWeight ?? listing?.weight ?? "";
  if (!qty && qty !== 0) return "—";
  return `${qty} ${unit}`;
}

export default function SellerInventoryPage() {
  const { data, isLoading } = useMyListings();
  const listings = data?.listings || data?.data || [];

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const cards = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? listings.filter((l) => {
          const hay = `${l.title ?? ""} ${l.materialType ?? ""} ${l.location ?? ""} ${l.status ?? ""}`.toLowerCase();
          return hay.includes(q);
        })
      : listings;

    return filtered.map((listing) => {
      const pill = statusToPill(listing.status);
      const materialType = (listing.materialType || "").toUpperCase();
      const fallbackImg = materialImageMap[materialType] || steelScrapImg;
      const img = getListingImageUrl(listing, fallbackImg);
      return {
        id: listing.id ?? listing._id,
        title: listing.title ?? listing.name ?? "Listing",
        statusPill: pill,
        img,
        quantity: formatQuantity(listing),
        price: formatPrice(listing),
        location: listing.location || listing.state || "Lagos",
      };
    });
  }, [listings, query]);

  const totalCount = cards.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(page, totalPages);
  const slice = cards.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <SellerLayout pageTitle="Inventory">
      <Flex gap={3} mb={4} align="center" wrap="wrap">
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          placeholder="Search inventory..."
          maxW="420px"
          bg="white"
        />
        <Button variant="outline" bg="white">
          More Filters
        </Button>
      </Flex>

      {isLoading ? (
        <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} gap={4}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardBody>
                <Skeleton height="160px" mb={3} />
                <Skeleton height="20px" mb={2} />
                <Skeleton height="20px" />
              </CardBody>
            </Card>
          ))}
        </Grid>
      ) : totalCount === 0 ? (
        <Box borderWidth="1px" borderColor="gray.200" bg="white" borderRadius="lg" p={6}>
          <Text fontWeight={700} mb={2}>
            Empty inventory
          </Text>
          <Box height="240px" borderRadius="md" bg="gray.50" display="flex" alignItems="center" justifyContent="center">
            <Text color="gray.500">Empty state image slot</Text>
          </Box>
        </Box>
      ) : (
        <>
          <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} gap={4}>
            {slice.map((c) => (
              <Card key={c.id} bg="white" borderRadius="lg" overflow="hidden" borderWidth="1px" borderColor="gray.100">
                <CardBody p={0}>
                  <Box position="relative">
                    <Image src={c.img} alt={c.title} height="160px" width="100%" objectFit="cover" />
                    <Box
                      position="absolute"
                      top="10px"
                      left="10px"
                      px={2}
                      py={1}
                      bg={`${c.statusPill.color}.500`}
                      color="white"
                      borderRadius="999px"
                      fontSize="12px"
                      fontWeight={800}
                    >
                      {c.statusPill.label}
                    </Box>
                  </Box>
                  <Box p={4}>
                    <Text fontWeight={800} noOfLines={2} mb={2}>
                      {c.title}
                    </Text>
                    <Stack spacing={1.5} mb={3}>
                      <Text color="gray.600" fontSize="14px">
                        {c.quantity}
                      </Text>
                      <Text fontWeight={800}>{c.price}</Text>
                      <Text fontSize="13px" color="gray.500">
                        {c.location}
                      </Text>
                    </Stack>
                    <Button as={Link} to={`/seller/listing/${c.id}`} width="100%" colorScheme="green">
                      View
                    </Button>
                  </Box>
                </CardBody>
              </Card>
            ))}
          </Grid>

          <Pagination page={safePage} pageSize={pageSize} totalCount={totalCount} onPageChange={setPage} />
        </>
      )}
    </SellerLayout>
  );
}

