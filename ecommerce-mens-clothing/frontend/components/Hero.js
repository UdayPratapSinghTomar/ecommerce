const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1520974735194-7960d699223c?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-40"></div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 py-16 lg:grid-cols-2 lg:items-center">
          <div className="text-white">
            <p className="text-sm font-semibold tracking-widest uppercase text-white/70">SHOP.CO</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Find clothes that matches your style
            </h1>
            <p className="mt-4 max-w-lg text-lg text-white/80">
              Discover curated outfits for every mood  designed for comfort, built for confidence.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#products"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-black shadow-lg transition hover:bg-gray-100"
              >
                Shop Now
              </a>
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/80">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-white">200+</span>
                  <span>Premium Products</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-white">2,000+</span>
                  <span>Happy Customers</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-white">30,000+</span>
                  <span>Orders Delivered</span>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 right-0 w-full rounded-3xl bg-gradient-to-r from-black/0 to-black/90 lg:w-[80%]" />
            <img
              src="https://images.unsplash.com/photo-1520975914086-2a928e5dfb61?auto=format&fit=crop&w=1200&q=80"
              alt="Hero model"
              className="h-96 w-full max-w-lg rounded-3xl object-cover shadow-2xl sm:h-[36rem]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
