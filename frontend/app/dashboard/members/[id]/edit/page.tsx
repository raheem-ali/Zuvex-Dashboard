import ContentForm from "@/components/admin/ContentForm";
import { membersConfig } from "@/lib/resources";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ContentForm config={membersConfig} id={id} />;
}
