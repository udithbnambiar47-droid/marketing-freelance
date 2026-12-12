export default function SectionHeading({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto mb-12 max-w-[680px] text-center">
      <h2 className="heading-4 sm:heading-3 text-white">{title}</h2>
      <p className="body-3 mt-4 text-slate-400">{text}</p>
    </div>
  );
}
