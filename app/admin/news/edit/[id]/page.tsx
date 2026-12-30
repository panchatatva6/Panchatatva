import NewsForm from "@/components/admin/NewsForm";

export const dynamic = "force-dynamic";

export default async function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <h1>Edit Article</h1>
      <p className="sub">Update the article.</p>
      <NewsForm id={id} />
    </>
  );
}
