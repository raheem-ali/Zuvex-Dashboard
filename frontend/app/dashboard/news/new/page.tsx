import ContentForm from "@/components/admin/ContentForm";
import { newsConfig } from "@/lib/resources";

export default function Page() {
  return <ContentForm config={newsConfig} />;
}
