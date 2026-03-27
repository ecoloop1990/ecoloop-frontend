import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  HStack,
  Input,
  Link as ChakraLink,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useForm, useWatch } from "react-hook-form";
import { Link } from "react-router-dom";
import { signupSchema } from "../../schemas/authSchemas.js";
import { useSignupMutation } from "../../features/auth/useAuthMutations.js";
import ecoLoopLogo from "../../assets/brand/ecoloop-logo.png";

export default function SignupPage() {
  const mutation = useSignupMutation();
  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(signupSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      phoneNumber: "",
      username: "",
      password: "",
      confirmPassword: "",
      userType: "buyer",
      termsAccepted: false,
    },
  });

  const termsAccepted = useWatch({ control, name: "termsAccepted" });
  const userType = useWatch({ control, name: "userType" });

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
          <Text mt={4} color="gray.600" maxW="360px">
            Connect, trade, and grow sustainably with verified eco-businesses.
          </Text>
        </Box>

        <Box flex="1" bg="white" borderRadius="2xl" p={{ base: 5, md: 8 }} maxW="460px" mx="auto">
          <Heading size="xl" mb={1}>
            Create Account
          </Heading>
          <Text color="gray.500" mb={4}>
            Join EcoLoop today
          </Text>

          <HStack mb={4}>
            <Button
              type="button"
              size="sm"
              variant={userType === "buyer" ? "solid" : "outline"}
              colorScheme="green"
              onClick={() => setValue("userType", "buyer", { shouldValidate: true })}
            >
              Buyer
            </Button>
            <Button
              type="button"
              size="sm"
              variant={userType === "seller" ? "solid" : "outline"}
              colorScheme="green"
              onClick={() => setValue("userType", "seller", { shouldValidate: true })}
            >
              Seller
            </Button>
          </HStack>

          <form onSubmit={handleSubmit((values) => mutation.mutate(values))}>
            <Stack gap={3}>
              <FormControl isInvalid={Boolean(errors.name)}>
                <FormLabel>Full Name</FormLabel>
                <Input placeholder="John Doe" {...register("name")} />
                <FormErrorMessage>{errors.name?.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={Boolean(errors.email)}>
                <FormLabel>Email Address</FormLabel>
                <Input placeholder="john@example.com" {...register("email")} />
                <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={Boolean(errors.phoneNumber)}>
                <FormLabel>Phone Number</FormLabel>
                <Input placeholder="+2348012345678" {...register("phoneNumber")} />
                <FormErrorMessage>{errors.phoneNumber?.message}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={Boolean(errors.username)}>
                <FormLabel>Username</FormLabel>
                <Input placeholder="johndoe" {...register("username")} />
                <FormErrorMessage>{errors.username?.message}</FormErrorMessage>
              </FormControl>

              <HStack align="start">
                <FormControl isInvalid={Boolean(errors.password)}>
                  <FormLabel>Password</FormLabel>
                  <Input type="password" {...register("password")} />
                  <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={Boolean(errors.confirmPassword)}>
                  <FormLabel>Confirm Password</FormLabel>
                  <Input type="password" {...register("confirmPassword")} />
                  <FormErrorMessage>{errors.confirmPassword?.message}</FormErrorMessage>
                </FormControl>
              </HStack>

              <Input type="hidden" {...register("userType")} value={userType} />
              <label style={{ fontSize: "14px" }}>
                <input type="checkbox" {...register("termsAccepted")} /> I agree to the Terms & Conditions
              </label>
              {errors.termsAccepted ? <Text color="red.500">{errors.termsAccepted.message}</Text> : null}
              <Button
                type="submit"
                colorScheme="green"
                isLoading={mutation.isPending}
                disabled={!isValid || !termsAccepted}
              >
                Create Account
              </Button>
              <Text textAlign="center" fontSize="sm" color="gray.500">
                Already have an account?{" "}
                <ChakraLink as={Link} to="/login" color="green.600" fontWeight="600">
                  Sign in
                </ChakraLink>
              </Text>
            </Stack>
          </form>
        </Box>
      </Flex>
    </Flex>
  );
}
