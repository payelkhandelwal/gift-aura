const Hero = () => (
  <section className="bg-slate-900 text-white">
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-6">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Gift Aura</p>
        <h1 className="text-4xl font-semibold sm:text-5xl">Discover curated gifts for every moment.</h1>
        <p className="text-lg text-slate-300">
          Find thoughtful presents, personalized collections, and fast delivery for birthdays, celebrations, and special milestones.
        </p>
      </div>
      <div className="flex flex-col gap-4 sm:flex-row">
        <a href="/products" className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-300">
          Shop Gifts
        </a>
        <a href="/collections" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 px-6 py-3 text-sm text-white transition hover:border-white hover:bg-white/20">
          Explore Collections
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
