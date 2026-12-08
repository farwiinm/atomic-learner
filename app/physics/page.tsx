import SubjectPage, { subjectMetadata } from "@/components/SubjectPage";
import { subjectBySlug } from "@/content/subjects";

export const metadata = subjectMetadata("physics");

export default function Page() {
  return <SubjectPage subject={subjectBySlug("physics")!} />;
}
