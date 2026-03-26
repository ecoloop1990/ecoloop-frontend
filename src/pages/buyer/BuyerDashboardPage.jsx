import { Badge, Box, Button, Card, CardBody, Flex, HStack, Image, Input, SimpleGrid, Stack, Text, Tag } from "@chakra-ui/react";
import DataSkeleton from "../../components/DataSkeleton.jsx";
import { useFeed } from "../../features/buyer/useBuyerData.js";
import { useApiData } from "../../hooks/useApiData.js";
import BuyerLayout from "../../components/buyer/BuyerLayout.jsx";
import { Link } from "react-router-dom";
import { useMyTransactions } from "../../features/buyer/useBuyerData.js";
import Pagination from "../../components/Pagination.jsx";
import { getListingImageUrl } from "../../utils/resolveImageUrl.js";
import steelScrapImg from "../../assets/inventory/steel-scrap.png";
import hdpePlasticImg from "../../assets/inventory/hdpe-plastic.png";
import cardboardBoxesImg from "../../assets/inventory/cardboard-boxes.png";
import woodPalletsImg from "../../assets/inventory/wood-pallets.png";
import glassBottlesImg from "../../assets/inventory/glass-bottles.png";

const materialTypes = ["WOOD", "METAL", "PLASTIC", "GLASS", "CARDBOARD", "BIODEGRADABLE"];

export default function BuyerDashboardPage() {
  const { selectedMaterialType, setSelectedMaterialType } = useApiData();
  const { data, isLoading } = useFeed(selectedMaterialType);
  const items = data?.listings || data?.data || [];

  const { data: buyerTx } = useMyTransactions("buyer");
  const buyerTransactions = buyerTx?.transactions || buyerTx?.data || [];
  const totalOrders = buyerTransactions.length;

  const materialImageMap = {
    METAL: steelScrapImg,
    PLASTIC: hdpePlasticImg,
    CARDBOARD: cardboardBoxesImg,
    WOOD: woodPalletsImg,
    GLASS: glassBottlesImg,
    BIODEGRADABLE: woodPalletsImg,
  };

  return (
    <BuyerLayout pageTitle="Dashboard">
      <Flex gap={4} mb={6} wrap="wrap">
        <Card bg="white" borderRadius="lg" p={4} borderWidth="1px" borderColor="gray.100" flex="1" minW="220px">
          <Text fontSize="sm" color="gray.500" mb={2}>
            My Orders
          </Text>
          <Text fontSize="2xl" fontWeight={950}>
            {totalOrders}
          </Text>
          <Tag mt={2} size="sm" colorScheme="green">
            Ready
          </Tag>
        </Card>
      </Flex>

      <HStack wrap="wrap" mb={6}>
        {materialTypes.map((type) => (
          <Button
            key={type}
            size="sm"
            onClick={() => setSelectedMaterialType(type)}
            variant={selectedMaterialType === type ? "solid" : "outline"}
          >
            {type}
          </Button>
        ))}
      </HStack>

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
              <Image
                src={getListingImageUrl(listing, materialImageMap[String(listing.materialType ?? "").toUpperCase()] || steelScrapImg)}
                alt={listing.title}
                height="160px"
                width="100%"
                objectFit="cover"
              />
              <CardBody p={4}>
                <Stack spacing={2}>
                  <Text fontWeight={900} noOfLines={1}>
                    {listing.title}
                  </Text>
                  <Text fontSize="13px" color="gray.500" noOfLines={2}>
                    {listing.description}
                  </Text>
                  <HStack justify="space-between" align="center">
                    <Badge>{listing.materialType}</Badge>
                    <Text fontWeight={950}>
                      {String(listing.currency ?? "NGN").toUpperCase() === "NGN"
                        ? `₦${Number(listing.price ?? 0).toLocaleString("en-NG")}`
                        : `${listing.currency} ${listing.price}`}
                    </Text>
                  </HStack>
                  <Button as={Link} to={`/buyer/transaction?listingId=${encodeURIComponent(String(listing.id ?? listing._id))}`} colorScheme="green" width="100%">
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
