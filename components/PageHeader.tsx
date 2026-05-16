export function PageHeader({
  eyebrow,
  title,
  children
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-5">
      <p className="text-sm font-black uppercase tracking-[0.18em] text-ember">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-black text-ink sm:text-4xl">{title}</h1>
      {children ? <p className="mt-3 max-w-2xl text-base font-medium text-ink/65">{children}</p> : null}
    </div>
  );
}
