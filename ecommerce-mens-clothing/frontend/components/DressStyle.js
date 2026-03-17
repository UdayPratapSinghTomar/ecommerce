const DressStyle = () => {
  const styles = [
    { name: 'Casual', image: 'https://images.unsplash.com/photo-1520975914086-2a928e5dfb61?auto=format&fit=crop&w=800&q=80' },
    { name: 'Formal', image: 'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=800&q=80' },
    { name: 'Party', image: 'https://images.unsplash.com/photo-1520975749964-5ee0dc74b3d4?auto=format&fit=crop&w=800&q=80' },
    { name: 'Gym', image: 'https://images.unsplash.com/photo-1517964603305-1d7a6520b3f3?auto=format&fit=crop&w=800&q=80' },
    { name: 'Street', image: 'https://images.unsplash.com/photo-1520975609093-9f0b4b94a689?auto=format&fit=crop&w=800&q=80' },
    { name: 'Travel', image: 'https://images.unsplash.com/photo-1520974704502-0bd00891c89a?auto=format&fit=crop&w=800&q=80' },
  ]

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-8">Browse by Dress Style</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {styles.map((style) => (
            <div key={style.name} className="group relative overflow-hidden rounded-2xl shadow-lg">
              <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <img
                src={style.image}
                alt={style.name}
                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end p-6">
                <div className="text-white">
                  <p className="text-xl font-semibold">{style.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DressStyle
