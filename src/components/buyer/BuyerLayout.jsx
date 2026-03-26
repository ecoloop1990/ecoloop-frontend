import { Box, Flex, Heading, Link as ChakraLink, Stack, Text } from "@chakra-ui/react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";

function IconGrid() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="5" height="5" rx="0.5" />
      <rect x="10" y="3" width="5" height="5" rx="0.5" />
      <rect x="17" y="3" width="4" height="5" rx="0.5" />
      <rect x="3" y="10" width="5" height="5" rx="0.5" />
      <rect x="10" y="10" width="5" height="5" rx="0.5" />
      <rect x="17" y="10" width="4" height="5" rx="0.5" />
      <rect x="3" y="17" width="5" height="4" rx="0.5" />
      <rect x="10" y="17" width="5" height="4" rx="0.5" />
      <rect x="17" y="17" width="4" height="4" rx="0.5" />
    </svg>
  );
}

function IconMap() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconTx() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 17L17 7" />
      <path d="M17 7H7v10" />
    </svg>
  );
}

export default function BuyerLayout({ pageTitle, children }) {
  const location = useLocation();
  const { user, logout } = useAuth();

  const items = [
    { to: "/buyer/dashboard", label: "Dashboard", icon: <IconGrid /> },
    { to: "/buyer/marketplace", label: "Market Place", icon: <IconMap /> },
    { to: "/buyer/transaction", label: "Transaction", icon: <IconTx /> },
  ];

  return (
    <Flex minH="100vh" bg="#f6fbf6">
      <Box w="270px" bg="white" borderRightWidth="1px" p={4}>
        <Box mb={6}>
          <Heading size="md" color="green.600">
            EcoLoop
          </Heading>
        </Box>
        <Stack spacing={2}>
          {items.map((item) => {
            const active = location.pathname.startsWith(item.to);
            return (
              <ChakraLink
                key={item.to}
                as={Link}
                to={item.to}
                display="flex"
                alignItems="center"
                gap={3}
                px={3}
                py={2}
                borderRadius="12px"
                bg={active ? "green.50" : "transparent"}
                color={active ? "green.700" : "gray.600"}
                fontWeight={active ? 700 : 600}
              >
                <Box color={active ? "green.600" : "gray.500"}>{item.icon}</Box>
                {item.label}
              </ChakraLink>
            );
          })}
        </Stack>

        <Box mt={8}>
          <Text fontSize="sm" color="gray.500">
            Buyer account
          </Text>
          <Text fontWeight={800} noOfLines={1}>
            {user?.name || user?.fullName || "Buyer"}
          </Text>
          <Box mt={4}>
            <Box
              as="button"
              type="button"
              onClick={logout}
              width="100%"
              textAlign="center"
              py={2}
              border="1px solid"
              borderColor="red.200"
              color="red.600"
              borderRadius="12px"
              fontWeight={700}
            >
              Logout
            </Box>
          </Box>
        </Box>
      </Box>

      <Box flex="1" p={{ base: 4, md: 8 }}>
        <Box mb={6}>
          <Text fontSize="sm" color="gray.500">
            Buyer
          </Text>
          <Heading size="lg">{pageTitle}</Heading>
        </Box>
        {children}
      </Box>
    </Flex>
  );
}

