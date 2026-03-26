import { Skeleton, Stack } from "@chakra-ui/react";

export default function DataSkeleton() {
  return (
    <Stack gap={3}>
      <Skeleton height="28px" />
      <Skeleton height="28px" />
      <Skeleton height="28px" />
      <Skeleton height="28px" />
    </Stack>
  );
}
