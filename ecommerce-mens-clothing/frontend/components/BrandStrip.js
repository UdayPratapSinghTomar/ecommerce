const BrandStrip = () => {
  const brands = ['VERSACE', 'ZARA', 'GUCCI', 'PRADA', 'CALVIN KLEIN']

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-8">
          {brands.map((brand) => (
            <div
              key={brand}
              className="flex h-14 w-32 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-sm font-semibold text-gray-700 shadow-sm"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BrandStrip
