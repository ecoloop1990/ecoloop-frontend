import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useToast } from "@chakra-ui/react";
import { useApiClient } from "../../hooks/useApiClient.js";
import { useAuth } from "../../hooks/useAuth.js";

function getRoleRedirect(userType) {
  return userType === "seller" ? "/seller/dashboard" : "/buyer/dashboard";
}

export function useSignupMutation() {
  const api = useApiClient();
  const { login } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  return useMutation({
    mutationFn: (payload) =>
      api("/api/v1/auth/register", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: (data) => {
      login(data.token, data.user);
      toast({ title: "Signup successful", status: "success", duration: 3000, isClosable: true });
      navigate(getRoleRedirect(data.user.userType), { replace: true });
    },
    onError: (error) => {
      toast({ title: error.message || "Signup failed", status: "error", duration: 4000, isClosable: true });
    },
  });
}

export function useLoginMutation() {
  const api = useApiClient();
  const { login } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  return useMutation({
    mutationFn: (payload) =>
      api("/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: (data) => {
      login(data.token, data.user);
      toast({ title: "Welcome back", status: "success", duration: 3000, isClosable: true });
      navigate(getRoleRedirect(data.user.userType), { replace: true });
    },
    onError: (error) => {
      toast({ title: error.message || "Login failed", status: "error", duration: 4000, isClosable: true });
    },
  });
}
