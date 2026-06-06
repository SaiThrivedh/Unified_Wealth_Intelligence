import RoleGuard from "@/components/RoleGuard";

export default function InvestorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RoleGuard role="investor">{children}</RoleGuard>;
}
