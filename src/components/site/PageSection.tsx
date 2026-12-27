// A ruled section: heading in the margin, content beside it.
export default function PageSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t-2 border-ink pt-6 pb-14 md:pb-20 grid lg:grid-cols-12 gap-x-12 gap-y-6 scroll-mt-4">
      <h2 className="headline headline-accented text-[2.75rem] md:text-6xl lg:text-[3.25rem] lg:col-span-4">{title}</h2>
      <div className="lg:col-span-8 min-w-0">{children}</div>
    </section>
  );
}
