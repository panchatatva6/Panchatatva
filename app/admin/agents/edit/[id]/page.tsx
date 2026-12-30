import AgentForm from "@/components/admin/AgentForm";

export const dynamic = "force-dynamic";

export default async function EditAgentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <h1>Edit Agent</h1>
      <p className="sub">Update the team member.</p>
      <AgentForm id={id} />
    </>
  );
}
