import { Suspense } from "react";
import { Loading } from "@/components/Loading";
import { Quest } from "@/components/quest/Quest";

/** One static page for all voice messages: /hoeren?etappe=3 */
export default function QuestPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Quest />
    </Suspense>
  );
}
