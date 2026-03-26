import { Box, Card, Flex, HStack, Image, SimpleGrid, Stack, Text, Tag, Button } from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import DataSkeleton from "../../components/DataSkeleton.jsx";
import { useListingDetails } from "../../features/seller/useSellerData.js";
import SellerLayout from "../../components/seller/SellerLayout.jsx";
import { Link } from "react-router-dom";
import { getListingImageUrl } from "../../utils/resolveImageUrl.js";
import steelScrapImg from "../../assets/inventory/steel-scrap.png";

export default function ListingDetailsPage() {
  const { id } = useParams();
  const { data, isLoading } = useListingDetails(id);
  const listing = data?.listing || data?.data?.listing || data?.data || {};

  return (
    <SellerLayout pageTitle="Listing Details">
      <Flex gap={3} mb={4} align="center">
        <Button as={Link} to="/seller/listings" variant="outline" colorScheme="green">
          Back
        </Button>
        <Text fontSize="sm" color="gray.500">
          ID: {listing.id || id}
        </Text>
      </Flex>

      {isLoading ? (
        <DataSkeleton />
      ) : (
        <Card bg="white" borderRadius="lg" p={4}>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap={6}>
            <Box>
              <Image
                src={getListingImageUrl(listing, steelScrapImg)}
                alt={listing.title || "Listing"}
                maxH="340px"
                objectFit="cover"
                width="100%"
                borderRadius="lg"
              />
              <Stack mt={3} direction="row" flexWrap="wrap" gap={2}>
                <Tag colorScheme="green">{String(listing.materialType ?? "").toUpperCase() || "MATERIAL"}</Tag>
                <Tag colorScheme="gray">{String(listing.state ?? "").toUpperCase()}</Tag>
                <Tag colorScheme="blue">{String(listing.status ?? "").toUpperCase()}</Tag>
              </Stack>
            </Box>

            <Box>
              <Text fontSize="3xl" fontWeight={950} mb={2}>
                {listing.title || "—"}
              </Text>
              <Text fontSize="lg" fontWeight={900} mb={3}>
                {listing.currency} {listing.price}
              </Text>

              <Stack spacing={2} mb={4}>
                <Text>
                  <b>Location:</b> {listing.location || listing.state || "Lagos"}
                </Text>
                <Text>
                  <b>Quantity:</b> {listing.quantity ?? "—"} {listing.unit ?? ""}
                </Text>
                <Text>
                  <b>Detected Items:</b> {(listing.detectedItems || []).join(", ") || "—"}
                </Text>
                {listing.totalWeight != null ? (
                  <Text>
                    <b>Total Weight:</b> {listing.totalWeight}
                  </Text>
                ) : null}
                {listing.carbonFootprint != null ? (
                  <Text>
                    <b>Carbon Footprint:</b> {listing.carbonFootprint}
                  </Text>
                ) : null}
                {listing.co2Saved != null ? (
                  <Text>
                    <b>CO2 Saved:</b> {listing.co2Saved}
                  </Text>
                ) : null}
              </Stack>

              <Text color="gray.600" mb={3}>
                {listing.description || "—"}
              </Text>

              <Text>
                <b>Notes:</b> {listing.notes || "—"}
              </Text>

              {listing.seller ? (
                <Box mt={6} p={4} borderWidth="1px" borderColor="gray.100" borderRadius="lg" bg="gray.50">
                  <Text fontWeight={900} mb={2}>
                    Seller Info
                  </Text>
                  <Stack spacing={1.5}>
                    <Text>
                      <b>Name:</b> {listing.seller.name}
                    </Text>
                    <Text>
                      <b>Email:</b> {listing.seller.email || "—"}
                    </Text>
                    <Text>
                      <b>Phone:</b> {listing.seller.phoneNumber || "—"}
                    </Text>
                    <Text>
                      <b>Username:</b> {listing.seller.username || "—"}
                    </Text>
                  </Stack>
                </Box>
              ) : null}
            </Box>
          </SimpleGrid>
        </Card>
      )}
    </SellerLayout>
  );
}
