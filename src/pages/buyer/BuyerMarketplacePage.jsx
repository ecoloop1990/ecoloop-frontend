import { Card, CardBody, Flex, Image, Input, SimpleGrid, Stack, Text, Box, Button, Tag } from "@chakra-ui/react";
import DataSkeleton from "../../components/DataSkeleton.jsx";
import BuyerLayout from "../../components/buyer/BuyerLayout.jsx";
import { useMarketplace } from "../../features/buyer/useBuyerData.js";
import { useApiData } from "../../hooks/useApiData.js";
import Pagination from "../../components/Pagination.jsx";
import { getListingImageUrl } from "../../utils/resolveImageUrl.js";
import steelScrapImg from "../../assets/inventory/steel-scrap.png";
import hdpePlasticImg from "../../assets/inventory/hdpe-plastic.png";
import cardboardBoxesImg from "../../assets/inventory/cardboard-boxes.png";
import woodPalletsImg from "../../assets/inventory/wood-pallets.png";
import glassBottlesImg from "../../assets/inventory/glass-bottles.png";
import { Link } from "react-router-dom";

export default function BuyerMarketplacePage() {
  const { marketplaceState, setMarketplaceState } = useApiData();
  const { data, isLoading } = useMarketplace(marketplaceState);
  const items = data?.listings || data?.data || [];

  const materialImageMap = {
    METAL: steelScrapImg,
    PLASTIC: hdpePlasticImg,
    CARDBOARD: cardboardBoxesImg,
    WOOD: woodPalletsImg,
    GLASS: glassBottlesImg,
    BIODEGRADABLE: woodPalletsImg,
  };

  const statusToTag = (status) => {
    const s = String(status ?? "").toUpperCase();
    if (s === "PUBLISHED" || s === "ACTIVE") return { label: "ACTIVE", scheme: "green" };
    if (s === "PENDING" || s === "DRAFT") return { label: "PENDING", scheme: "yellow" };
    if (s === "COMPLETED") return { label: "COMPLETED", scheme: "blue" };
    if (s === "CANCELLED") return { label: "CANCELLED", scheme: "red" };
    return { label: s || "—", scheme: "gray" };
  };

  return (
    <BuyerLayout pageTitle="Marketplace">
      <Flex gap={3} mb={6} align="center" wrap="wrap">
        <Stack maxW="320px" spacing={2} w="full">
          <Text fontWeight="700" color="gray.600">
            State
          </Text>
          <Input value={marketplaceState} onChange={(e) => setMarketplaceState(e.target.value)} bg="white" />
        </Stack>
      </Flex>

      {isLoading ? (
        <DataSkeleton />
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap={4}>
          {items.map((listing) => (
            <Card
              key={listing.id ?? listing._id}
              bg="white"
              borderRadius="lg"
              overflow="hidden"
              borderWidth="1px"
              borderColor="gray.100"
            >
              <Box position="relative">
                <Image
                  src={getListingImageUrl(listing, materialImageMap[String(listing.materialType ?? "").toUpperCase()] || steelScrapImg)}
                  alt={listing.title || "Listing"}
                  height="160px"
                  width="100%"
                  objectFit="cover"
                />
                <Box position="absolute" top="10px" left="10px">
                  {(() => {
                    const t = statusToTag(listing.status);
                    return (
                      <Tag size="sm" colorScheme={t.scheme}>
                        {t.label}
                      </Tag>
                    );
                  })()}
                </Box>
              </Box>

              <CardBody p={4}>
                <Stack spacing={2}>
                  <Text fontWeight={900} noOfLines={1}>
                    {listing.title}
                  </Text>
                  <Text fontSize="13px" color="gray.500" noOfLines={1}>
                    {listing.location || listing.state || "Lagos"}
                  </Text>
                  <Text fontWeight={950}>
                    {String(listing.currency ?? "NGN").toUpperCase() === "NGN"
                      ? `₦${Number(listing.price ?? 0).toLocaleString("en-NG")}`
                      : `${listing.currency} ${listing.price}`}
                  </Text>

                  <Button
                    as={Link}
                    to={`/buyer/transaction?listingId=${encodeURIComponent(String(listing.id ?? listing._id))}`}
                    colorScheme="green"
                    width="100%"
                  >
                    Create Transaction
                  </Button>
                </Stack>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      )}
    </BuyerLayout>
  );
}
