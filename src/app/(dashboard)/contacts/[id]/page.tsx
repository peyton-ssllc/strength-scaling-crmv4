import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/crm/page-header";
import { getLeadActivities, getLeadById } from "@/lib/leads";

export const dynamic = "force-dynamic";

export default async function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const contact = await getLeadById(id);
  if (!contact) notFound();
  const activities = await getLeadActivities(id);

  return (
    <>
      <Link href="/contacts" className="mb-5 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft className="size-4" /> Back to contacts</Link>
      <PageHeader eyebrow="Contact" title={contact.business} description="Lead details, contact info, notes, and activity timeline." />
      <div className="grid gap-5 lg:grid-cols-[1fr_.8fr]">
        <section className="card p-6">
          <div className="mb-5 flex items-start justify-between gap-4"><div><h2 className="text-2xl font-bold text-white">{contact.business}</h2><p className="text-slate-400">{contact.contact || "No contact name"}</p></div><span className="badge">{contact.status}</span></div>
          <div className="grid gap-3 text-sm text-slate-300">
            <div className="flex gap-3"><Phone className="size-4 text-sky-300" /> {contact.phone || "No phone"}</div>
            <div className="flex gap-3"><Mail className="size-4 text-sky-300" /> {contact.email || "No email"}</div>
            <div className="flex gap-3"><MapPin className="size-4 text-sky-300" /> {[contact.city, contact.state].filter(Boolean).join(", ") || "No location"}</div>
          </div>
          <div className="mt-6 rounded-lg border border-white/10 bg-black/20 p-4"><div className="label">Notes</div><p className="mt-2 text-sm text-slate-300">{contact.notes || "No notes yet."}</p></div>
        </section>
        <aside className="card p-6">
          <div className="label mb-4">Activity Timeline</div>
          <div className="space-y-3">
            {activities.length ? activities.map((item) => <div key={item.id} className="rounded-lg border border-white/10 p-3"><div className="font-semibold text-white">{item.outcome || item.type}</div><div className="text-xs text-slate-500">{item.createdAt ? new Date(item.createdAt).toLocaleString() : ""}</div><p className="mt-2 text-sm text-slate-300">{item.note || "No note"}</p></div>) : <p className="text-sm text-slate-400">No activity yet. Log the first call from My Queue.</p>}
          </div>
        </aside>
      </div>
    </>
  );
}
