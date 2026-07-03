const categories = [
  { title: "For Her", description: "Thoughtful gifts for the women you love." },
  { title: "For Him", description: "Curated finds for him, from tech to style." },
  { title: "Home", description: "Stylish home gifts for every space." },
  { title: "Kids", description: "Playful presents for little ones." },
];

const Categories = () => (
  <section className="bg-white py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">Collections</p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-900">Shop by category</h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <div key={category.title} className="rounded-3xl border border-slate-200 p-6 transition hover:shadow-lg">
            <h3 className="text-xl font-semibold text-slate-900">{category.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{category.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Categories;
