import { Button, HStack } from "@chakra-ui/react";

export default function Pagination({ page, pageSize, totalCount, onPageChange, siblingCount = 1 }) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);

  if (!totalCount || totalCount <= pageSize) return null;

  const start = Math.max(1, safePage - siblingCount);
  const end = Math.min(totalPages, safePage + siblingCount);

  const pages = [];
  if (start > 1) pages.push(1);
  if (start > 2) pages.push("ellipsis-start");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < totalPages - 1) pages.push("ellipsis-end");
  if (end < totalPages) pages.push(totalPages);

  return (
    <HStack justify="flex-end" spacing={2} mt={4}>
      <Button size="sm" onClick={() => onPageChange(safePage - 1)} disabled={safePage <= 1}>
        Previous
      </Button>
      <HStack spacing={1}>
        {pages.map((p, idx) =>
          p === "ellipsis-start" || p === "ellipsis-end" ? (
            <span key={`${p}-${idx}`} style={{ padding: "0 6px", color: "#667085" }}>
              ...
            </span>
          ) : (
            <Button
              key={p}
              size="sm"
              variant={p === safePage ? "solid" : "outline"}
              colorScheme="green"
              onClick={() => onPageChange(p)}
            >
              {p}
            </Button>
          ),
        )}
      </HStack>
      <Button size="sm" onClick={() => onPageChange(safePage + 1)} disabled={safePage >= totalPages}>
        Next
      </Button>
    </HStack>
  );
}

