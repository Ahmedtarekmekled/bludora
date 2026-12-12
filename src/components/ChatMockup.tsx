import { ArrowRight, MessageCircle } from "lucide-react";

export default function ChatMockup({ avatar, compact }: { avatar: string; compact?: boolean }) {
  const post = (
    <div className="min-w-0 rounded-xl border border-line bg-panel p-4 shadow-sm sm:p-5">
      <div className="flex items-center gap-3 border-b border-line pb-3">
        <img src={avatar} alt="" width={40} height={40} className="h-10 w-10 rounded-lg border border-line" />
        <div>
          <p className="font-semibold tracking-tight">Mühteşem</p>
          <p className="text-sm text-muted">Example product post</p>
        </div>
      </div>
      <p className="mt-4 text-sm font-semibold">New season · Style 4521</p>
      <p className="mt-1 text-sm text-muted">Sizes 36, 38, 40, 42 · Set of 4</p>
      <p className="mt-2 text-lg font-semibold">$32</p>
      <p className="mt-3 flex items-center gap-2 text-sm text-accent-strong"><MessageCircle size={15} /> Order on WhatsApp</p>
    </div>
  );

  if (compact) return <div className="mx-auto w-full max-w-xs">{post}</div>;

  return (
    <div className="mx-auto grid max-w-3xl items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
      <div className="rounded-xl border border-line bg-panel p-4 shadow-sm sm:p-5">
        <div className="flex items-center gap-3 border-b border-line pb-3">
          <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-lg bg-raised text-muted"><MessageCircle size={19} /></span>
          <div><p className="font-semibold tracking-tight">Supplier channel</p><p className="text-sm text-muted">Example incoming post</p></div>
        </div>
        <p className="mt-4 text-sm font-semibold">New stock · Code 4521</p>
        <p className="mt-1 text-sm text-muted">36 / 38 / 40 / 42 · Set of 4</p>
        <p className="mt-2 text-lg font-semibold">$29</p>
        <p className="mt-3 text-sm text-muted">Supplier phone and channel link</p>
      </div>
      <ArrowRight aria-hidden="true" size={20} className="mx-auto rotate-90 text-accent-strong sm:rotate-0" />
      {post}
    </div>
  );
}
