import ContentList from "@/components/admin/ContentList";
import { membersConfig } from "@/lib/resources";

export default function Page() {
  return <ContentList config={membersConfig} />;
}
