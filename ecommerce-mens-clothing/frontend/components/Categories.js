const Categories = () => {
  const categories = [
    { name: 'Casual', image: 'https://images.unsplash.com/photo-1520974735194-7960d699223c?auto=format&fit=crop&w=800&q=80' },
    { name: 'Formal', image: 'https://images.unsplash.com/photo-1520975749964-5ee0dc74b3d4?auto=format&fit=crop&w=800&q=80' },
    { name: 'Party', image: 'https://images.unsplash.com/photo-1520975609093-9f0b4b94a689?auto=format&fit=crop&w=800&q=80' },
    { name: 'Gym', image: 'https://images.unsplash.com/photo-1517964603305-1d7a6520b3f3?auto=format&fit=crop&w=800&q=80' },
    { name: 'Travel', image: 'https://images.unsplash.com/photo-1520974704502-0bd00891c89a?auto=format&fit=crop&w=800&q=80' },
    { name: 'Weekend', image: 'https://images.unsplash.com/photo-1520974870081-c0fbb3445a1d?auto=format&fit=crop&w=800&q=80' },
  ]

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">Shop by Category</h2>
          <p className="mt-2 text-gray-600">Shop the latest items in your favorite categories.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div key={category.name} className="group relative overflow-hidden rounded-2xl shadow-lg">
              <img
                src={category.image}
                alt={category.name}
                className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-xl font-semibold">{category.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories
