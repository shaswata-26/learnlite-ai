"use client";

import { useEffect, useState } from "react";
import { useCurrentUser } from "@/src/features/auth/hooks";

export function useHydratedAuth() {
  const [mounted, setMounted] = useState(false);
  const currentUserQuery = useCurrentUser();

  useEffect(() => {
    setMounted(true);
  }, []);

  return {
    mounted,
    data: currentUserQuery.data,
    isLoading: currentUserQuery.isLoading,
    error: currentUserQuery.error,
    isError: currentUserQuery.isError,
    refetch: currentUserQuery.refetch,
  };
}