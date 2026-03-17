import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Emma K.',
    rating: 5,
    quote: 'Amazing quality and fast shipping! My go-to shop for everyday outfits.',
  },
  {
    name: 'Alex R.',
    rating: 5,
    quote: 'The styles are always on point – great customer service too.',
  },
  {
    name: 'James L.',
    rating: 5,
    quote: 'I love the fit and feel of every piece. Highly recommended!',
  },
]

const Testimonials = () => {
  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">Our Happy Customers</h2>
          <p className="mt-2 text-gray-600">Real reviews from real shoppers.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, idx) => (
                  <Star key={idx} className="h-5 w-5 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">{testimonial.quote}</p>
              <p className="text-sm font-semibold text-gray-900">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
