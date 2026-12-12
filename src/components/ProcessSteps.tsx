const steps = [
  ["Brief", "Tell us about your business and what your customers need to do."],
  ["Design", "Review the design with us before we write the code."],
  ["Build", "Try the site on a live preview as we build it."],
  ["Launch", "We connect your domain and hand over hosting and your dashboard."],
];

export default function ProcessSteps({ title }: { title: string }) {
  return <section className="wrap py-14 sm:py-20 lg:py-24">
    <h2 className="section-title">{title}</h2>
    <ol className="process-steps">
      {steps.map(([label, body], i) => <li key={label} data-enter data-delay={i * 50}>
        <span className="process-number" style={{ animationDelay: `${i * 0.9}s` }}>0{i + 1}</span>
        <span className="process-line" data-process-line aria-hidden="true"><span className="process-pulse" style={{ animationDelay: `${i * 0.9}s` }} /></span>
        <div><h3 className="text-2xl tracking-tight">{label}</h3>
          <p className="mt-2 max-w-[34ch] leading-relaxed text-muted">{body}</p></div>
      </li>)}
    </ol>
  </section>;
}
