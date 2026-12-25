import ContentForm from "@/components/admin/ContentForm";
import { newsConfig } from "@/lib/resources";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ContentForm config={newsConfig} id={id} />;
}
