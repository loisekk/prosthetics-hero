import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'
import { PRODUCTS } from '../data/products'

export default function Products() {
  useEffect(() => {
    document.title = 'Products — Prosthetics Hero'
  }, [])

  return (
    <div className="min-h-screen bg-[#f0f0ee]">
      <section className="px-6 sm:px-12 md:px-20 lg:px-28 pt-16 sm:pt-24 pb-16">
        <div className="max-w-2xl mb-10">
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-blue-500 mb-4">
            Products
          </span>

          <h1 className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium text-gray-900 tracking-tight mb-3">
            Prosthetics designed for real life.
          </h1>

          <p className="text-[13px] text-gray-500">
            Every product is tested with real users before it reaches you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
          {PRODUCTS.map((product) => (
            <Card key={product.slug} className="flex flex-col justify-between">
              <div>
                <h3 className="text-[1.125rem] font-medium text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-[13px] text-gray-500 leading-relaxed mb-4">
                  {product.shortDescription}
                </p>
                <span className="text-[13px] font-medium text-gray-700">
                  {product.price}
                </span>
              </div>

              <div className="mt-4">
                <Link
                  to={`/products/${product.slug}`}
                  className="inline-flex items-center gap-2 text-[13px] font-medium text-blue-500 border border-blue-400 rounded-full px-5 py-2.5 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-200 group"
                >
                  Learn more
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    &rarr;
                  </span>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
