import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@chakra-ui/react";
import { useApiClient } from "../../hooks/useApiClient.js";

export function useFeed(materialType) {
  const api = useApiClient();
  return useQuery({
    queryKey: ["feed", materialType],
    queryFn: () => api(`/api/v1/listings/feed?materialType=${materialType}`),
  });
}

export function useMarketplace(state = "lagos") {
  const api = useApiClient();
  return useQuery({
    queryKey: ["marketplace", state],
    queryFn: () => api(`/api/v1/marketplace?state=${state}`),
  });
}

export function useMyTransactions(type) {
  const api = useApiClient();
  return useQuery({
    queryKey: ["transactions", type],
    queryFn: () => api(`/api/v1/transactions/my-transactions?type=${type}`),
  });
}

export function useCreateTransaction() {
  const api = useApiClient();
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: (payload) =>
      api("/api/v1/transactions", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["transactions", "buyer"] });
      queryClient.invalidateQueries({ queryKey: ["transactions", "seller"] });
      toast({
        title: "Transaction created",
        description: "Please continue with seller offline.",
        status: "success",
        duration: 4000,
        isClosable: true,
      });
      return data;
    },
    onError: (error) =>
      toast({
        title: error.message || "Failed to create transaction",
        status: "error",
        duration: 5000,
        isClosable: true,
      }),
  });
}
