import ContentList from "@/components/admin/ContentList";
import { newsConfig } from "@/lib/resources";

export default function Page() {
  return <ContentList config={newsConfig} />;
}
