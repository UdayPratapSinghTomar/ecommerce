'use client'

import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'

const AdminDashboardPage = () => {
  const { user } = useSelector((state) => state.auth)
  const router = useRouter()

  const [vendors, setVendors] = useState([])
  const [products, setProducts] = useState([])
  const [realtimeStats, setRealtimeStats] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showCreateSuperAdmin, setShowCreateSuperAdmin] = useState(false)
  const [newSuperAdmin, setNewSuperAdmin] = useState({ name: '', email: '', password: '' })

  const token = typeof window !== 'undefined' ? localStorage.getItem('user') : null
  const authToken = token ? JSON.parse(token)?.token : null

  useEffect(() => {
    if (!user || !['admin', 'superadmin'].includes(user.role)) {
      router.push('/login')
      return
    }

    fetchData()
  }, [user])

  const fetchData = async () => {
    setLoading(true)
    setError(null)

    try {
      const [vendorsRes, statsRes, productsRes] = await Promise.all([
        fetch('http://localhost:5000/api/superadmin/vendors', {
          headers: { Authorization: `Bearer ${authToken}` },
        }),
        fetch('http://localhost:5000/api/superadmin/analytics', {
          headers: { Authorization: `Bearer ${authToken}` },
        }),
        user.role === 'superadmin' ? fetch('http://localhost:5000/api/superadmin/products', {
          headers: { Authorization: `Bearer ${authToken}` },
        }) : Promise.resolve(null),
      ])

      if (!vendorsRes.ok) throw new Error('Failed to load vendors')
      if (!statsRes.ok) throw new Error('Failed to load stats')

      const vendorsData = await vendorsRes.json()
      const statsData = await statsRes.json()

      setVendors(vendorsData)
      setRealtimeStats(statsData)

      if (user.role === 'superadmin' && productsRes) {
        if (productsRes.ok) {
          const productsData = await productsRes.json()
          setProducts(productsData)
        }
      }
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const updateVendor = async (vendorId, updates) => {
    try {
      const res = await fetch(`http://localhost:5000/api/superadmin/vendors/${vendorId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(updates),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.message || 'Update failed')
      }

      const updatedVendor = await res.json()
      setVendors((prev) => prev.map((v) => (v._id === updatedVendor._id ? updatedVendor : v)))
    } catch (err) {
      setError(err.message)
    }
  }

  const toggleBlock = (vendor) => {
    updateVendor(vendor._id, { isBlocked: !vendor.isBlocked })
  }

  const toggleApprove = (vendor) => {
    updateVendor(vendor._id, { isApproved: !vendor.isApproved })
  }

  const createSuperAdmin = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch('http://localhost:5000/api/superadmin/superadmins', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(newSuperAdmin),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.message || 'Creation failed')
      }

      alert('Superadmin created successfully!')
      setNewSuperAdmin({ name: '', email: '', password: '' })
      setShowCreateSuperAdmin(false)
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) {
    return <div className="p-8 text-center text-gray-600">Loading admin dashboard…</div>
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-700">
          <strong>Error:</strong> {error}
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-gray-900">Admin dashboard</h1>
        {user.role === 'superadmin' && (
          <button
            onClick={() => setShowCreateSuperAdmin(!showCreateSuperAdmin)}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Create Superadmin
          </button>
        )}
      </div>
      <p className="mt-2 text-sm text-gray-600">Manage vendors and track real-time platform activity.</p>

      {showCreateSuperAdmin && (
        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-gray-900">Create New Superadmin</h2>
          <form onSubmit={createSuperAdmin} className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                value={newSuperAdmin.name}
                onChange={(e) => setNewSuperAdmin({ ...newSuperAdmin, name: e.target.value })}
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                value={newSuperAdmin.email}
                onChange={(e) => setNewSuperAdmin({ ...newSuperAdmin, email: e.target.value })}
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                value={newSuperAdmin.password}
                onChange={(e) => setNewSuperAdmin({ ...newSuperAdmin, password: e.target.value })}
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
              >
                Create
              </button>
              <button
                type="button"
                onClick={() => setShowCreateSuperAdmin(false)}
                className="rounded-lg bg-gray-600 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {realtimeStats && (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <p className="text-sm font-medium text-gray-500">Total users</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{realtimeStats.totalUsers}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <p className="text-sm font-medium text-gray-500">Total vendors</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{realtimeStats.totalVendors}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <p className="text-sm font-medium text-gray-500">Total revenue</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">${realtimeStats.totalRevenue.toFixed(2)}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <p className="text-sm font-medium text-gray-500">Orders (last 24h)</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{realtimeStats.last24hOrders}</p>
            <p className="mt-1 text-xs text-gray-500">Revenue: ${realtimeStats.last24hRevenue.toFixed(2)}</p>
          </div>
        </div>
      )}

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-gray-900">Vendors</h2>
        <p className="mt-1 text-sm text-gray-500">Manage vendor accounts, block/unblock and approve.</p>

        <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-600">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Products</th>
                <th className="px-4 py-3">Orders</th>
                <th className="px-4 py-3">Revenue</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((vendor) => (
                <tr key={vendor._id} className="border-t border-gray-100">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{vendor.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{vendor.email}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{vendor.totalProducts ?? 0}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{vendor.totalOrders ?? 0}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">${(vendor.totalSales ?? 0).toFixed(2)}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {vendor.isBlocked ? (
                      <span className="rounded-full bg-red-50 px-2 py-1 text-xs font-semibold text-red-700">Blocked</span>
                    ) : vendor.isApproved ? (
                      <span className="rounded-full bg-green-50 px-2 py-1 text-xs font-semibold text-emerald-700">Active</span>
                    ) : (
                      <span className="rounded-full bg-yellow-50 px-2 py-1 text-xs font-semibold text-amber-700">Pending</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-medium">
                    <button
                      onClick={() => toggleBlock(vendor)}
                      className="mr-2 rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200"
                    >
                      {vendor.isBlocked ? 'Unblock' : 'Block'}
                    </button>
                    <button
                      onClick={() => toggleApprove(vendor)}
                      className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      {vendor.isApproved ? 'Revoke' : 'Approve'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {user.role === 'superadmin' && products.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-gray-900">All Products by Vendors</h2>
          <p className="mt-1 text-sm text-gray-500">View all products across all vendors.</p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-600">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Vendor</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Category</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-t border-gray-100">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{product.title}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{product.vendorId?.name || 'Unknown'}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">${product.price.toFixed(2)}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{product.stock}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{product.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  )
}

export default AdminDashboardPage
