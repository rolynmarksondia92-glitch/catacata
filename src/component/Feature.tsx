function Features() {
  const features = [
    {
      title: "Clean Design",
      description: "Minimal and intentional layouts that put content first without visual noise.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.048 4.025a3 3 0 01-4.293 0l1.414-1.415a.75.75 0 111.06 1.06l-1.414 1.415zm5.048-4.025L15.75 9.75l-1.414-1.414L12.53 10.122a3 3 0 01-4.242 0L6.88 8.712a.75.75 0 111.06-1.06l1.414 1.414a1.5 1.5 0 002.122 0l1.414-1.414a1.5 1.5 0 012.122 0l1.414 1.414a.75.75 0 111.06 1.06l-1.414 1.414z" />
        </svg>
      )
    },
    {
      title: "Fast Performance",
      description: "Optimized for speed with lightweight assets and efficient rendering.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      )
    },
    {
      title: "Fully Responsive",
      description: "Looks great on every device, from mobile phones to large desktop screens.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-20 px-6 bg-[#f0eeea]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-semibold text-[#3a3a3a] mb-3">
            What We Offer
          </h2>
          <p className="text-[#9e9a92] text-base max-w-md mx-auto">
            Thoughtfully crafted features designed with simplicity in mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 border border-[#e5e3df] hover:border-[#c8c4bc] transition-colors duration-300"
            >
              <div className="w-11 h-11 flex items-center justify-center rounded-md bg-[#3a3a3a] text-[#c8c4bc] mb-5">
                {feature.icon}
              </div>
              <h3 className="text-lg font-medium text-[#3a3a3a] mb-2">
                {feature.title}
              </h3>
              <p className="text-[#9e9a92] text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;