// import AppShell from "@/components/common/app-shell";
import AppShell from "@/src/components/common/app-shell";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}