import Link from "next/link";
import { PageHeader } from "@/components/crm/page-header";
import { getLeads } from "@/lib/leads";

export const dynamic = "force-dynamic";

const stages = ["Interested", "Booked", "Follow Up", "Called", "Lost"];

export default async function PipelineClientsPage() {
  const leads = await getLeads(500);
  return (
    <>
      <PageHeader eyebrow="Pipeline & Clients" title="Team pipeline board" description="The internal view for tracking warm leads, booked meetings, and client handoff candidates." />
      <div className="grid gap-4 xl:grid-cols-5">
        {stages.map((stage) => {
          const stageLeads = leads.filter((lead) => lead.status === stage);
          return <section key={stage} className="card min-h-[28rem] p-3"><div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3"><h2 className="font-black text-white">{stage}</h2><span className="badge">{stageLeads.length}</span></div><div className="space-y-3">{stageLeads.map((lead)=><Link key={lead.id} href={`/contacts/${lead.id}`} className="block rounded-lg border border-white/10 bg-black/25 p-3 hover:border-sky-300/30 hover:bg-sky-400/10"><div className="font-bold text-white">{lead.business}</div><div className="mt-1 text-xs text-slate-500">{lead.contact || lead.phone || "No contact"}</div><div className="mt-3 flex items-center justify-between"><span className="text-xs text-slate-500">{lead.source || "Imported"}</span><span className="text-xs font-black text-sky-200">{lead.score}</span></div></Link>)}</div></section>;
        })}
      </div>
    </>
  );
}
