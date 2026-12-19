import { redirect } from "next/navigation";
import { AdminApp } from "@/components/Admin/AdminApp";
import { isAuthed } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAuthed())) redirect("/admin/login");
  return <AdminApp />;
}
