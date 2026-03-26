import { Box, Button, Card, Flex, Image, Input, SimpleGrid, Stack, Tag, Text } from "@chakra-ui/react";
import { useMemo, useState } from "react";
import { useMyListings } from "../../features/seller/useSellerData.js";
import { useSellerTransactions } from "../../features/seller/useSellerData.js";
import SellerLayout from "../../components/seller/SellerLayout.jsx";
import DataSkeleton from "../../components/DataSkeleton.jsx";
import { getListingImageUrl } from "../../utils/resolveImageUrl.js";
import steelScrapImg from "../../assets/inventory/steel-scrap.png";
import Pagination from "../../components/Pagination.jsx";
import { Link } from "react-router-dom";

export default function SellerDashboardPage() {
  const { data, isLoading } = useMyListings();
  const { data: txData, isLoading: txLoading } = useSellerTransactions();
  
  const transactions = useMemo(
    () => txData?.transactions || txData?.data || [],
    [txData]
  );
  const listings = useMemo(
    () => data?.listings || data?.data || [],
    [data]
  );
 

  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return listings;
    return listings.filter((l) => {
      const hay = `${l.title ?? ""} ${l.materialType ?? ""} ${l.status ?? ""} ${l.location ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [listings, query]);

  const metrics = useMemo(() => {
    const active = listings.filter((l) => ["ACTIVE", "PUBLISHED"].includes(String(l.status ?? "").toUpperCase())).length;
    const pending = listings.filter((l) => ["PENDING", "DRAFT"].includes(String(l.status ?? "").toUpperCase())).length;
    const totalTons = listings.reduce((sum, l) => {
      const qty = Number(l.totalWeight ?? l.quantity ?? l.weight ?? 0);
      // heuristic: if unit is kg and big, convert to tons
      const unit = String(l.unit ?? "").toLowerCase();
      if (unit.includes("kg") && qty >= 1000) return sum + qty / 1000;
      return sum + qty;
    }, 0);
    const totalRevenueNaira = listings.reduce((sum, l) => sum + (Number(l.price) || 0), 0);
    const offers = transactions.filter((t) => ["PENDING", "ACCEPTED", "COMPLETED"].includes(String(t.status ?? "").toUpperCase())).length;
    const co2SavedKg = totalTons * 500;
    return { active, pending, totalTons, totalRevenueNaira, offers, co2SavedKg };
  }, [listings, transactions]);

  return (
    <SellerLayout pageTitle="Dashboard">
      {isLoading || txLoading ? (
        <DataSkeleton />
      ) : (
        <>
          <Card bg="white" borderRadius="lg" p={4} mb={4}>
            <Flex gap={3} align="center" justify="space-between" wrap="wrap">
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search listings..." maxW="420px" bg="white" />
              <Button as={Link} to="/seller/listings" colorScheme="green" variant="solid">
                Create New Listing
              </Button>
            </Flex>
          </Card>

          <SimpleGrid columns={{ base: 1, md: 2, xl: 4 }} gap={4} mb={4}>
            <Card bg="white" borderRadius="lg" borderWidth="1px" borderColor="gray.100" p={4}>
              <Text fontSize="sm" color="gray.500" mb={2}>
                Total Listings (Active)
              </Text>
              <Text fontSize="2xl" fontWeight={900}>
                {metrics.active}
              </Text>
              <Tag size="sm" colorScheme="green" mt={2}>
                Active
              </Tag>
            </Card>
            <Card bg="white" borderRadius="lg" borderWidth="1px" borderColor="gray.100" p={4}>
              <Text fontSize="sm" color="gray.500" mb={2}>
                Total Revenue
              </Text>
              <Text fontSize="2xl" fontWeight={900}>
                ₦{Math.round(metrics.totalRevenueNaira).toLocaleString("en-NG")}
              </Text>
              <Tag size="sm" colorScheme="blue" mt={2}>
                Earnings
              </Tag>
            </Card>
            <Card bg="white" borderRadius="lg" borderWidth="1px" borderColor="gray.100" p={4}>
              <Text fontSize="sm" color="gray.500" mb={2}>
                Offers Received
              </Text>
              <Text fontSize="2xl" fontWeight={900}>
                {metrics.offers}
              </Text>
              <Tag size="sm" colorScheme="yellow" mt={2}>
                Pending
              </Tag>
            </Card>
            <Card bg="white" borderRadius="lg" borderWidth="1px" borderColor="gray.100" p={4}>
              <Text fontSize="sm" color="gray.500" mb={2}>
                Waste Diverted
              </Text>
              <Text fontSize="2xl" fontWeight={900}>
                {metrics.totalTons.toFixed(1)} Tons
              </Text>
              <Tag size="sm" colorScheme="green" mt={2}>
                CO2 Saved
              </Tag>
            </Card>
          </SimpleGrid>

          <Card bg="white" borderRadius="lg" p={4} mb={4}>
            <Text fontWeight={900} mb={2}>
              Sustainability Pulse
            </Text>
            <Flex gap={3} align="flex-end" height="64px">
              {(() => {
                const total = filtered.reduce((sum, l) => sum + Number(l.totalWeight ?? l.quantity ?? 0), 0) || 1;
                const shares = filtered.slice(0, 7).map((l) => Number(l.totalWeight ?? l.quantity ?? 0) / total);
                while (shares.length < 7) shares.push(0);
                return shares.map((share, idx) => (
                  <Box key={idx} width="12%" bg="green.50" borderRadius="8px" overflow="hidden">
                    <Box
                      height={`${Math.round(share * 100)}%`}
                      bg={share > 0.6 ? "green.500" : share > 0.25 ? "green.300" : "green.100"}
                      borderRadius="8px"
                      transition="height 200ms"
                    />
                  </Box>
                ));
              })()}
            </Flex>
            <Text fontSize="sm" color="gray.500" mt={2}>
              Estimated CO2 saved: {Math.round(metrics.co2SavedKg).toLocaleString("en-NG")} kg
            </Text>
          </Card>

          <Card bg="white" borderRadius="lg" p={4}>
            <Text fontWeight={900} mb={3}>
              Recent Listings
            </Text>
            {filtered.length === 0 ? (
              <Box height="220px" borderRadius="md" bg="gray.50" display="flex" alignItems="center" justifyContent="center">
                <Text color="gray.500">Empty state image slot</Text>
              </Box>
            ) : (
              <Box overflowX="auto">
                <Box as="table" width="100%" minW="780px">
                  <Box as="thead" bg="gray.50">
                    <Box as="tr">
                      <Box as="th" px={4} py={3} textAlign="left">
                        Item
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
                      <Box as="th" px={4} py={3}>
                        View
                      </Box>
                    </Box>
                  </Box>
                  <Box as="tbody">
                    {filtered.slice(0, 5).map((l) => {
                      const img = getListingImageUrl(l, steelScrapImg);
                      const status = String(l.status ?? "").toUpperCase();
                      const statusColor = ["ACTIVE", "PUBLISHED"].includes(status)
                        ? "green"
                        : ["PENDING", "DRAFT"].includes(status)
                          ? "yellow"
                          : status === "COMPLETED"
                            ? "blue"
                            : status === "CANCELLED"
                              ? "red"
                              : "gray";
                      return (
                        <Box as="tr" key={l.id ?? l._id} borderTopWidth="1px" borderTopColor="gray.100">
                          <Box as="td" px={4} py={3}>
                            <Flex gap={3} align="center">
                              <Image src={img} alt={l.title} boxSize="44px" borderRadius="10px" objectFit="cover" />
                              <Box>
                                <Text fontWeight={900} noOfLines={1}>
                                  {l.title}
                                </Text>
                                <Text fontSize="12px" color="gray.500">
                                  {l.materialType}
                                </Text>
                              </Box>
                            </Flex>
                          </Box>
                          <Box as="td" px={4} py={3}>
                            <Text color="gray.600">{l.quantity ?? l.totalWeight ?? "—"}</Text>
                          </Box>
                          <Box as="td" px={4} py={3}>
                            <Text fontWeight={900}>
                              {String(l.currency ?? "NGN").toUpperCase() === "NGN"
                                ? `₦${Number(l.price ?? 0).toLocaleString("en-NG")}`
                                : `${l.price ?? "—"} ${l.currency ?? ""}`}
                            </Text>
                          </Box>
                          <Box as="td" px={4} py={3}>
                            <Tag size="sm" colorScheme={statusColor}>
                              {status}
                            </Tag>
                          </Box>
                          <Box as="td" px={4} py={3}>
                            <Button as={Link} to={`/seller/listing/${l.id ?? l._id}`} size="sm" variant="outline" colorScheme="green">
                              View
                            </Button>
                          </Box>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              </Box>
            )}
          </Card>
        </>
      )}
    </SellerLayout>
  );
}
