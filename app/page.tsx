import ReminderComponent from "@/components/reminderComponent";
import WorkflowComponent from "@/components/worflowComponent";


export default function Home() {
  return (
  <div className="container mx-auto max-w-5xl py-10">
    <ReminderComponent/>
    <WorkflowComponent/>
  </div>
  );
}
