function Hero() {
  return (
    <section className="bg-stone-100 py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-semibold text-stone-800 leading-tight mb-6">
          Build something <span className="text-stone-500">meaningful</span>
        </h1>
        
        <p className="text-stone-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          A minimal foundation for your next project. No clutter, no noise — just clean design and solid code.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#"
            className="px-8 py-3 bg-stone-700 text-stone-200 rounded-md font-medium text-sm hover:bg-stone-800 transition-colors duration-200"
          >
            Get Started
          </a>
          <a
            href="#"
            className="px-8 py-3 border border-stone-300 text-stone-600 rounded-md font-medium text-sm hover:border-stone-400 hover:text-stone-800 transition-colors duration-200"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;