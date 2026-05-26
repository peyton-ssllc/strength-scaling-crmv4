import { PageHeader } from "@/components/crm/page-header";

export default function CalendarPage() {
  return <><PageHeader eyebrow="Calendar" title="Follow-ups and meetings" description="Use this as the home for scheduled callbacks, follow-ups, and booked sales meetings." /><div className="card p-6 text-slate-300">Follow-up dates saved from My Queue can be displayed here in the next CRM pass.</div></>;
}
