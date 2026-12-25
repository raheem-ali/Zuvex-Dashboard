import ContentForm from "@/components/admin/ContentForm";
import { membersConfig } from "@/lib/resources";

export default function Page() {
  return <ContentForm config={membersConfig} />;
}
