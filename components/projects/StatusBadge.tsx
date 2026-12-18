export default function StatusBadge({ status }: { status: string }) {
  const color =
    status === 'Complete' ? 'text-green-400 bg-green-400/10 border-green-400/20' :
    status === 'Ongoing'  ? 'text-sky-400 bg-sky-400/10 border-sky-400/20' :
    status === 'On Hold'  ? 'text-amber-400 bg-amber-400/10 border-amber-400/20' :
                            'text-zinc-400 bg-zinc-800 border-zinc-700'
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${color}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}
