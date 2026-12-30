import PropertyForm from "@/components/admin/PropertyForm";

export const dynamic = "force-dynamic";

export default function NewPropertyPage() {
  return (
    <>
      <h1>New Property</h1>
      <p className="sub">Add a new listing to the portfolio.</p>
      <PropertyForm />
    </>
  );
}
