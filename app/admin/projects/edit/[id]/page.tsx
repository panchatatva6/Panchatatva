import ProjectForm from "@/components/admin/ProjectForm";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <>
      <h1>Edit Project</h1>
      <p className="sub">Update the project details.</p>
      <ProjectForm id={id} />
    </>
  );
}
