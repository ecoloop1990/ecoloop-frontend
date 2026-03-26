import { Box, Button, Flex, Heading, Link as ChakraLink, VStack } from "@chakra-ui/react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import ecoLoopLogo from "../assets/brand/ecoloop-logo.png";

export default function AppShell({ title, navItems, children }) {
  const location = useLocation();
  const { logout } = useAuth();

  return (
    <Flex minH="100vh" bg="gray.50">
      <Box w={{ base: "70px", md: "250px" }} bg="white" borderRightWidth="1px" p={4}>
      <Link to="/" className="navbar-logo">
        <img src={ecoLoopLogo} alt="EcoLoop" />
      </Link>
        <VStack align="stretch" gap={2}>
          {navItems.map((item) => (
            <ChakraLink
              as={Link}
              key={item.to}
              to={item.to}
              px={3}
              py={2}
              borderRadius="md"
              bg={location.pathname.startsWith(item.to) ? "green.100" : "transparent"}
              fontWeight="medium"
            >
              {item.label}
            </ChakraLink>
          ))}
          <Button mt={4} colorScheme="red" variant="outline" onClick={logout}>
            Logout
          </Button>
        </VStack>
      </Box>
      <Box flex="1" p={{ base: 4, md: 8 }}>
        <Heading mb={6}>{title}</Heading>
        {children}
      </Box>
    </Flex>
  );
}
