import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Link as ChakraLink,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { loginSchema } from "../../schemas/authSchemas.js";
import { useLoginMutation } from "../../features/auth/useAuthMutations.js";
import ecoLoopLogo from "../../assets/brand/ecoloop-logo.png";

export default function LoginPage() {
  const mutation = useLoginMutation();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  return (
    <Flex minH="100vh" bg="#edf3ed" align="center" justify="center" p={6} position="relative">
      <ChakraLink as={Link} to="/" position="absolute" top="18px" left="18px">
        <Box as="img" src={ecoLoopLogo} alt="EcoLoop" h="34px" />
      </ChakraLink>
      <Flex w="full" maxW="980px" bg="#e4ece4" borderRadius="xl" p={{ base: 4, md: 7 }} gap={{ base: 6, md: 8 }}>
        <Box flex="1" display={{ base: "none", md: "block" }} py={2}>
          <Text fontSize="3xl" fontWeight="700" lineHeight="1.1" maxW="300px" mt={16}>
            Turn Waste into Opportunity
          </Text>
          <Text mt={4} color="gray.600" maxW="340px">
            Connect, trade, and grow sustainably with verified eco-businesses.
          </Text>
        </Box>

        <Box flex="1" bg="white" borderRadius="2xl" p={{ base: 5, md: 8 }} maxW="430px" mx="auto">
          <Heading size="xl" mb={1}>
            Welcome Back
          </Heading>
          <Text color="gray.500" mb={6}>
            Sign in to your account
          </Text>

          <form onSubmit={handleSubmit((values) => mutation.mutate(values))}>
            <Stack gap={4}>
              <FormControl isInvalid={Boolean(errors.email)}>
                <FormLabel>Email Address</FormLabel>
                <Input placeholder="name@company.com" {...register("email")} />
                <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={Boolean(errors.password)}>
                <FormLabel>Password</FormLabel>
                <Input type="password" placeholder="********" {...register("password")} />
                <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
              </FormControl>

              <Button type="submit" colorScheme="green" isLoading={mutation.isPending} disabled={!isValid}>
                Sign In
              </Button>

              <Text textAlign="center" fontSize="sm" color="gray.500">
                Don't have an account?{" "}
                <ChakraLink as={Link} to="/signup" color="green.600" fontWeight="600">
                  Sign Up
                </ChakraLink>
              </Text>
            </Stack>
          </form>
        </Box>
      </Flex>
    </Flex>
  );
}
