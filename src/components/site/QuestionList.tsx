// Questions set in two columns: question left, answer right.
export default function QuestionList({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <div className="border-t border-paper-line">
      {items.map(({ q, a }) => (
        <div key={q} className="grid md:grid-cols-[2fr_3fr] gap-x-10 gap-y-2 py-5 border-b border-paper-line">
          <h3 className="font-bold text-lg leading-snug">{q}</h3>
          <div className="leading-relaxed">{a}</div>
        </div>
      ))}
    </div>
  );
}
