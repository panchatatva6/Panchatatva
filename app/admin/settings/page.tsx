import SettingsForm from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default function AdminSettingsPage() {
  return (
    <>
      <h1>Site Settings</h1>
      <p className="sub">Manage global content shown across the public site.</p>
      <SettingsForm />
    </>
  );
}
