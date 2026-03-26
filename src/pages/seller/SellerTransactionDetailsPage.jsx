import { Box, Button, Card, Flex, Image, Stack, Tag, Text } from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import { useSellerTransactions } from "../../features/seller/useSellerData.js";
import SellerLayout from "../../components/seller/SellerLayout.jsx";
import DataSkeleton from "../../components/DataSkeleton.jsx";
import { Link } from "react-router-dom";
import { getListingImageUrl } from "../../utils/resolveImageUrl.js";

export default function SellerTransactionDetailsPage() {
  const { id } = useParams();
  const { data } = useSellerTransactions();
  const transactions = data?.transactions || data?.data || [];
  const tx = transactions.find((t) => String(t.id) === String(id));

  return (
    <SellerLayout pageTitle="Transaction Details">
      <Flex gap={3} mb={4} align="center">
        <Button as={Link} to="/seller/transaction" variant="outline" colorScheme="green">
          Back
        </Button>
        <Text fontSize="sm" color="gray.500">
          ID: {tx?.id || id}
        </Text>
      </Flex>

      {tx ? (
        <Card bg="white" borderRadius="lg" p={4}>
          <Stack direction={{ base: "column", md: "row" }} gap={5}>
            <Box flex="1">
              <Image
                src={getListingImageUrl(tx.listing || tx.item || {}, "")}
                alt={tx.listing?.title || "Listing"}
                borderRadius="lg"
                objectFit="cover"
                maxH="340px"
                width="100%"
              />
            </Box>
            <Box flex="1" minW="260px">
              <Text fontSize="2xl" fontWeight={900} mb={1}>
                {tx.listing?.title || tx.listingTitle || "Listing"}
              </Text>
              <Flex wrap="wrap" gap={2} mb={3}>
                <Tag colorScheme="green">{String(tx.status ?? "PENDING").toUpperCase()}</Tag>
                <Tag colorScheme="gray">{tx.quantity ?? tx.listing?.quantity ?? "—"} </Tag>
              </Flex>
              <Text color="gray.600" mb={3}>
                {tx.listing?.location || tx.listing?.state || "Lagos"}
              </Text>

              <Stack spacing={2}>
                <Text>
                  <b>Buyer:</b> {tx.buyer?.name || tx.buyer?.username || "—"}
                </Text>
                <Text>
                  <b>Buyer Email:</b> {tx.buyer?.email || "—"}
                </Text>
                <Text>
                  <b>Buyer Phone:</b> {tx.buyer?.phoneNumber || tx.buyer?.phone || "—"}
                </Text>
                <Text>
                  <b>Seller:</b> {tx.seller?.name || tx.seller?.username || "—"}
                </Text>
                <Text>
                  <b>Seller Phone:</b> {tx.seller?.phoneNumber || tx.seller?.phone || "—"}
                </Text>
              </Stack>
            </Box>
          </Stack>

          <Box mt={6} pt={4} borderTopWidth="1px" borderTopColor="gray.100">
            <Stack spacing={2}>
              <Text>
                <b>Created At:</b> {tx.createdAt || tx.date || "—"}
              </Text>
              <Text>
                <b>Offered Price:</b> {tx.price ?? tx.offeredPrice ?? tx.totalPrice ?? tx.amount ?? "—"}
              </Text>
              {tx.notes ? (
                <Text>
                  <b>Notes:</b> {tx.notes}
                </Text>
              ) : null}
            </Stack>
          </Box>
        </Card>
      ) : (
        <Box>
          <DataSkeleton />
        </Box>
      )}
    </SellerLayout>
  );
}
