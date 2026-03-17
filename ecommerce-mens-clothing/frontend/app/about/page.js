import { CheckCircle, Users, Award, Truck } from 'lucide-react'

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-black text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              About SHOP.CO
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl text-gray-300">
              We&apos;re passionate about bringing you the finest men&apos;s clothing with exceptional quality,
              style, and service. Every piece tells a story of craftsmanship and modern design.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Our Story
              </h2>
              <div className="mt-6 space-y-6 text-lg text-gray-600">
                <p>
                  Founded in 2020, SHOP.CO began with a simple mission: to make premium men&apos;s fashion
                  accessible to everyone. We believe that great style shouldn&apos;t come with a hefty price tag.
                </p>
                <p>
                  Our journey started in a small warehouse, carefully curating pieces from the world&apos;s
                  best designers and manufacturers. Today, we&apos;re proud to serve customers across the globe,
                  maintaining the same commitment to quality and authenticity that defined our beginnings.
                </p>
                <p>
                  Every item in our collection is selected with care, ensuring it meets our rigorous standards
                  for comfort, durability, and timeless style. We&apos;re not just selling clothes – we&apos;re helping
                  you express your unique personality.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80"
                alt="Our team"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900">50K+</div>
              <div className="mt-2 text-sm text-gray-600">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900">10K+</div>
              <div className="mt-2 text-sm text-gray-600">Products Sold</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900">25+</div>
              <div className="mt-2 text-sm text-gray-600">Countries Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900">4.8★</div>
              <div className="mt-2 text-sm text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Our Values
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              These principles guide everything we do, from product selection to customer service.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                <CheckCircle className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Quality First</h3>
              <p className="mt-2 text-sm text-gray-600">
                Every product undergoes rigorous quality checks to ensure it meets our high standards.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Customer Focus</h3>
              <p className="mt-2 text-sm text-gray-600">
                Your satisfaction is our priority. We&apos;re here to help with any questions or concerns.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                <Award className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Sustainability</h3>
              <p className="mt-2 text-sm text-gray-600">
                We&apos;re committed to eco-friendly practices and sustainable sourcing wherever possible.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
                <Truck className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Fast Shipping</h3>
              <p className="mt-2 text-sm text-gray-600">
                Quick and reliable delivery so you can enjoy your new favorites as soon as possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Meet Our Team
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
              The passionate people behind SHOP.CO who work tirelessly to bring you the best shopping experience.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
                alt="Team member"
                className="mx-auto h-32 w-32 rounded-full object-cover"
              />
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Alex Johnson</h3>
              <p className="text-sm text-gray-600">Founder & CEO</p>
            </div>

            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=400&q=80"
                alt="Team member"
                className="mx-auto h-32 w-32 rounded-full object-cover"
              />
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Sarah Chen</h3>
              <p className="text-sm text-gray-600">Head of Design</p>
            </div>

            <div className="text-center">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"
                alt="Team member"
                className="mx-auto h-32 w-32 rounded-full object-cover"
              />
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Michael Rodriguez</h3>
              <p className="text-sm text-gray-600">Operations Manager</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to Shop?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-300">
            Discover our latest collection and find your perfect style.
          </p>
          <div className="mt-8">
            <a
              href="/products"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-black hover:bg-gray-100"
            >
              Shop Now
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage