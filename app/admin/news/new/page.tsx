import NewsForm from "@/components/admin/NewsForm";

export const dynamic = "force-dynamic";

export default function AdminNewsPage() {
  return (
    <>
      <h1>New Article</h1>
      <p className="sub">Publish a news item or insight.</p>
      <NewsForm />
    </>
  );
}
