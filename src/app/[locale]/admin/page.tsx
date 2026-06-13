import { setRequestLocale } from "next-intl/server";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata = {
  title: "Dashboard administrateur | Fenix",
  description: "Interface complete de gestion e-commerce Fenix.",
};

export default async function AdminPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <AdminDashboard />;
}
