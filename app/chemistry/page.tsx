import SubjectPage, { subjectMetadata } from "@/components/SubjectPage";
import { subjectBySlug } from "@/content/subjects";

export const metadata = subjectMetadata("chemistry");

export default function Page() {
  return <SubjectPage subject={subjectBySlug("chemistry")!} />;
}
