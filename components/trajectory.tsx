import { TIMELINE } from "@/lib/content";
import { Timeline } from "@/components/timeline";

/** Work and teaching timeline (client, for the cursor photo preview). */
export function Trajectory() {
  return <Timeline entries={TIMELINE} />;
}
