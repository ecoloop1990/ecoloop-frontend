import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@chakra-ui/react";
import { useApiClient } from "../../hooks/useApiClient.js";

export function useMyListings() {
  const api = useApiClient();
  return useQuery({
    queryKey: ["seller", "listings"],
    queryFn: () => api("/api/v1/listings/my-listings"),
  });
}

export function useListingDetails(id) {
  const api = useApiClient();
  return useQuery({
    queryKey: ["listing", id],
    queryFn: () => api(`/api/v1/listings/${id}`),
    enabled: Boolean(id),
  });
}

function buildFormData(payload) {
  const form = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") form.append(key, value);
  });
  return form;
}

export function useCreateManualListing() {
  const api = useApiClient();
  const queryClient = useQueryClient();
  const toast = useToast();
  return useMutation({
    mutationFn: (payload) =>
      api("/api/v1/listings/manual", {
        method: "POST",
        body: buildFormData(payload),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seller", "listings"] });
      toast({ title: "Listing created", status: "success", duration: 3000, isClosable: true });
    },
    onError: (error) =>
      toast({
        title: error.message || "Failed to create listing",
        status: "error",
        duration: 5000,
        isClosable: true,
      }),
  });
}

export function useCreateAiListing() {
  const api = useApiClient();
  const queryClient = useQueryClient();
  const toast = useToast();
  return useMutation({
    mutationFn: (payload) =>
      api("/api/v1/listings/ai", {
        method: "POST",
        body: buildFormData(payload),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seller", "listings"] });
      toast({ title: "AI listing created", status: "success", duration: 3000, isClosable: true });
    },
    onError: (error) =>
      toast({
        title: error.message || "Failed to create AI listing",
        status: "error",
        duration: 5000,
        isClosable: true,
      }),
  });
}

export function useUpdateListingStatus() {
  const api = useApiClient();
  const queryClient = useQueryClient();
  const toast = useToast();
  return useMutation({
    mutationFn: ({ id, status }) =>
      api(`/api/v1/listings/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seller", "listings"] });
      toast({ title: "Listing updated", status: "success", duration: 3000, isClosable: true });
    },
    onError: (error) =>
      toast({
        title: error.message || "Failed to update status",
        status: "error",
        duration: 5000,
        isClosable: true,
      }),
  });
}

export function useSellerTransactions() {
  const api = useApiClient();
  return useQuery({
    queryKey: ["transactions", "seller"],
    queryFn: () => api("/api/v1/transactions/my-transactions?type=seller"),
  });
}
