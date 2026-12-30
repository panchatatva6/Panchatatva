import ProjectForm from "@/components/admin/ProjectForm";

export const dynamic = "force-dynamic";

export default function NewProjectPage() {
  return (
    <>
      <h1>New Project</h1>
      <p className="sub">Add a development project.</p>
      <ProjectForm />
    </>
  );
}
