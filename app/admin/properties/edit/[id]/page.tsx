import PropertyForm from "@/components/admin/PropertyForm";

export const dynamic = "force-dynamic";

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <h1>Edit Property</h1>
      <p className="sub">Update the listing details.</p>
      <PropertyForm id={id} />
    </>
  );
}
