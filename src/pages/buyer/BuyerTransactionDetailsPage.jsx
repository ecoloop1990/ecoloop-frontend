import { Box, Button, Card, Flex, Image, Stack, Tag, Text } from "@chakra-ui/react";
import { Link, useParams } from "react-router-dom";
import BuyerLayout from "../../components/buyer/BuyerLayout.jsx";
import { useMyTransactions } from "../../features/buyer/useBuyerData.js";
import { getListingImageUrl } from "../../utils/resolveImageUrl.js";

export default function BuyerTransactionDetailsPage() {
  const { id } = useParams();
  const { data: buyerData } = useMyTransactions("buyer");
  const { data: sellerData } = useMyTransactions("seller");
  const buyerTx = buyerData?.transactions || buyerData?.data || [];
  const sellerTx = sellerData?.transactions || sellerData?.data || [];
  const tx = [...buyerTx, ...sellerTx].find((t) => String(t.id ?? t._id) === String(id));
  console.log(tx);
  return (
    <BuyerLayout pageTitle="Transaction Details">
      <Flex gap={3} mb={4} align="center">
        <Button as={Link} to="/buyer/transaction" variant="outline" colorScheme="green">
          Back
        </Button>
        <Text fontSize="sm" color="gray.500">
          ID: {tx?.id || id}
        </Text>
      </Flex>

      <Card bg="white" borderRadius="lg" p={4}>
        {tx ? (
          <Stack direction={{ base: "column", md: "row" }} gap={5}>
            <Box flex="1">
              <Image
                src={getListingImageUrl(tx.listing ?? tx.item ?? {}, "")}
                alt={tx.listing?.title || tx.listingTitle || "Listing"}
                borderRadius="lg"
                objectFit="cover"
                maxH="340px"
                width="100%"
              />
            </Box>
            <Box flex="1">
              <Text fontSize="3xl" fontWeight={950} mb={2}>
                {tx.listing?.title || tx.listingTitle || "Listing"}
              </Text>
              <Flex wrap="wrap" gap={2} mb={3}>
                <Tag colorScheme="green">{String(tx.status ?? "PENDING").toUpperCase()}</Tag>
                <Tag colorScheme="gray">{tx.quantity ?? "—"}</Tag>
              </Flex>
              <Stack spacing={2}>
                <Text>
                  <b>Offered:</b> {tx.price ?? tx.offeredPrice ?? tx.totalPrice ?? tx.amount ?? "—"}
                </Text>
                <Text>
                  <b>Date:</b> {tx.createdAt || tx.date || tx.updatedAt || "—"}
                </Text>
                <Text>
                  <b>Buyer:</b> {tx.buyer?.name ?? tx.buyer?.username ?? "—"}
                </Text>
                <Text>
                  <b>Seller:</b> {tx.seller?.name ?? tx.seller?.username ?? "—"}
                </Text>
                <Text>
                  <b>Buyer Phone:</b> {tx.buyer?.phoneNumber ?? tx.buyer?.phone ?? "—"}
                </Text>
                <Text>
                  <b>Seller Phone:</b> {tx.seller?.phoneNumber ?? tx.seller?.phone ?? "—"}
                </Text>
                {tx.notes ? (
                  <Text>
                    <b>Notes:</b> {tx.notes}
                  </Text>
                ) : null}
              </Stack>
            </Box>
          </Stack>
        ) : (
          <Text color="gray.500">Transaction not found.</Text>
        )}
      </Card>
    </BuyerLayout>
  );
}
