const NewsletterCta = () => {
  return (
    <section className="bg-black text-white py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="text-3xl font-bold">Stay up to date about our latest offers</h2>
            <p className="mt-2 text-gray-200">Subscribe and be the first to know about new drops and exclusive deals.</p>
          </div>
          <div className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-full border border-white/30 bg-white/10 px-5 py-3 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="rounded-full bg-white px-6 py-3 font-semibold text-black hover:bg-gray-100">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsletterCta
