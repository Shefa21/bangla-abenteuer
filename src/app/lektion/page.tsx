import { Suspense } from "react";
import { Lesson } from "@/components/lesson/Lesson";
import { Loading } from "@/components/Loading";

/** One static page for all levels: /lektion?level=12, and &runde=2 for a round */
export default function LessonPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Lesson />
    </Suspense>
  );
}
