"use client";

import { useRouter } from "next/navigation";
import { useLogout } from "@/src/features/auth/hooks";
import { useHydratedAuth } from "@/src/hooks/use-hydrated-auth";

export default function UserMenu() {
  const router = useRouter();
  const logoutMutation = useLogout();
  const { mounted, data, isLoading } = useHydratedAuth();

  const user = data?.data?.user;

  async function handleLogout() {
    try {
      await logoutMutation.mutateAsync();
      router.push("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  }

  if (!mounted || isLoading) {
    return <div className="text-sm text-slate-400">Loading user...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex items-center gap-3">
      <div className="text-right">
        <p className="text-sm font-medium text-slate-900">{user.name}</p>
        <p className="text-xs text-slate-500">{user.email}</p>
      </div>

      <button
        onClick={handleLogout}
        disabled={logoutMutation.isPending}
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
      >
        {logoutMutation.isPending ? "Logging out..." : "Logout"}
      </button>
    </div>
  );
}