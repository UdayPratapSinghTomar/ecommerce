const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <h3 className="text-xl font-bold">SHOP.CO</h3>
            <p className="mt-4 text-sm text-gray-300">
              Premium menswear curated for every style. Fast shipping, easy returns.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-400">Shop</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="/products" className="text-gray-300 hover:text-white">
                  All Products
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Best Sellers
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-400">Company</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Press
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-400">Support</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Shipping
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white">
                  Returns
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
           {new Date().getFullYear()} SHOP.CO. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
