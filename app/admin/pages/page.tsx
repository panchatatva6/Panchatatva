import PagesForm from "@/components/admin/PagesForm";

export const dynamic = "force-dynamic";

export default function AdminPagesPage() {
  return (
    <>
      <h1>Content Pages</h1>
      <p className="sub">Edit legal and informational pages served from the CMS.</p>
      <PagesForm />
    </>
  );
}
