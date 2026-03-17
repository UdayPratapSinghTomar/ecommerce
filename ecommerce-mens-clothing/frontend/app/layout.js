import './globals.css'
import { Inter } from 'next/font/google'
import dynamic from 'next/dynamic'
import Script from 'next/script'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import WishlistInitializer from '../components/WishlistInitializer'

const inter = Inter({ subsets: ['latin'] })

const ReduxProvider = dynamic(() => import('../components/ReduxProvider'), {
  ssr: false,
})

export const metadata = {
  title: 'Men\'s Clothing Ecommerce',
  description: 'Multi-vendor eCommerce for men\'s clothing',
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      </head>
      <body className={`${inter.className} bg-gray-50 text-gray-900`}> 
        <ReduxProvider>
          <WishlistInitializer />
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ReduxProvider>
      </body>
    </html>
  )
}