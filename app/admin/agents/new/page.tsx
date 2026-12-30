import AgentForm from "@/components/admin/AgentForm";

export const dynamic = "force-dynamic";

export default function NewAgentPage() {
  return (
    <>
      <h1>New Agent</h1>
      <p className="sub">Add a team member.</p>
      <AgentForm />
    </>
  );
}
