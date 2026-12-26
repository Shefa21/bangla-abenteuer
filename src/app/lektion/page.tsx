import { Suspense } from "react";
import { Lesson } from "@/components/Lesson";
import { Loading } from "@/components/Loading";

/** One static page for all levels: /lektion?level=12 */
export default function LessonPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Lesson />
    </Suspense>
  );
}
