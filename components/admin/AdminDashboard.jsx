import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
import {
  BarChart3, Package, ShoppingBag, LogOut, Plus, Edit, Trash2,
  Download, Star,
} from 'lucide-react';
import { isAdminAuthenticated, setAdminAuth, formatPrice, ORDER_STATUS_COLORS } from '../../utils/helpers';
import { PRODUCTS, CATEGORIES, DEMO_ORDERS } from '../../lib/products';
import { fetchOrders, updateOrderStatus, getProductOverrides, saveProductOverrides } from '../../lib/orders';
import ProductImage from '../ProductImage';
import { getMRP } from '../../lib/products';
import toast from 'react-hot-toast';

const TABS = [
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'products', label: 'Products', icon: Package },
];

const STATUS_OPTIONS = ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState('analytics');
  const [orders, setOrders] = useState(DEMO_ORDERS);
  const [products, setProducts] = useState(PRODUCTS);
  const [orderSearch, setOrderSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({});
  const [authState, setAuthState] = useState('checking');

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      setAuthState('denied');
      router.replace('/admin');
      return;
    }
    setAuthState('ok');

    const overrides = getProductOverrides();
    if (overrides?.length) setProducts(overrides);

    fetchOrders()
      .then((data) => {
        if (data?.length) setOrders(data);
      })
      .catch(() => {
        setOrders(DEMO_ORDERS);
        toast.error('Using demo orders (database unavailable)');
      });
  }, [router]);

  const logout = () => {
    setAdminAuth(false);
    router.push('/admin');
  };

  const handleExport = async () => {
    try {
      const { exportOrdersToExcel } = await import('../../utils/exportExcel');
      exportOrdersToExcel(filteredOrders);
      toast.success('Excel file downloaded');
    } catch {
      toast.error('Export failed');
    }
  };

  const kpis = useMemo(() => {
    const revenue = orders
      .filter((o) => o.payment_status === 'paid' || o.payment_method === 'COD')
      .reduce((s, o) => s + Number(o.total || 0), 0);
    const pending = orders.filter((o) => ['Placed', 'Processing'].includes(o.order_status)).length;
    const lowStock = products.filter((p) => p.stock <= 3).length;
    return { revenue, totalOrders: orders.length, pending, lowStock };
  }, [orders, products]);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const q = orderSearch.toLowerCase();
      const matchSearch = !q || [o.order_id, o.customer_name, o.mobile].some((f) => String(f).toLowerCase().includes(q));
      const matchStatus = statusFilter === 'all' || o.order_status === statusFilter;
      const matchPayment = paymentFilter === 'all' || o.payment_method === paymentFilter;
      return matchSearch && matchStatus && matchPayment;
    });
  }, [orders, orderSearch, statusFilter, paymentFilter]);

  const handleStatusChange = async (orderId, status) => {
    await updateOrderStatus(orderId, status);
    setOrders((prev) => prev.map((o) => (o.order_id === orderId ? { ...o, order_status: status } : o)));
    toast.success('Status updated');
  };

  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '', model: '', category: 'domestic-ro', brand: 'Aquamedi',
      price: '', mrp: '', discount_percent: 0, stock: 0, is_featured: false,
      image_url: '', description: '',
    });
    setShowProductForm(true);
  };

  const openEditProduct = (p) => {
    setEditingProduct(p);
    setProductForm({ ...p, mrp: p.mrp || getMRP(p) });
    setShowProductForm(true);
  };

  const saveProduct = () => {
    if (!productForm.name || !productForm.price) {
      toast.error('Name and price are required');
      return;
    }
    const updated = {
      ...productForm,
      price: Number(productForm.price),
      mrp: Number(productForm.mrp) || getMRP(productForm),
      stock: Number(productForm.stock) || 0,
      discount_percent: Number(productForm.discount_percent) || 0,
      is_featured: Boolean(productForm.is_featured),
      id: editingProduct?.id ?? Date.now(),
    };
    let list;
    if (editingProduct) {
      list = products.map((p) => (p.id === editingProduct.id ? updated : p));
    } else {
      list = [...products, updated];
    }
    setProducts(list);
    saveProductOverrides(list);
    setShowProductForm(false);
    toast.success(editingProduct ? 'Product updated' : 'Product added');
  };

  const deleteProduct = (id) => {
    if (!confirm('Delete this product?')) return;
    const list = products.filter((p) => p.id !== id);
    setProducts(list);
    saveProductOverrides(list);
    toast.success('Product deleted');
  };

  const codCount = orders.filter((o) => o.payment_method === 'COD').length;
  const onlineCount = orders.filter((o) => o.payment_method === 'Online').length;
  const totalPay = codCount + onlineCount || 1;

  if (authState === 'checking') {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center">
        <p className="font-orbitron text-cyan animate-pulse">Loading dashboard...</p>
      </div>
    );
  }

  if (authState === 'denied') {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center">
        <p className="text-gray-400">Redirecting to login...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy flex">
      <aside className="w-64 glass border-r border-cyan/10 flex flex-col fixed h-full z-30">
        <div className="p-6 border-b border-cyan/10">
          <h1 className="font-orbitron text-cyan text-lg">Aquamedi</h1>
          <p className="text-gray-500 text-xs">Admin Panel</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                tab === t.id ? 'bg-cyan/20 text-cyan' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <t.icon size={18} /> {t.label}
            </button>
          ))}
        </nav>
        <button onClick={logout} className="m-4 flex items-center gap-2 text-red-400 hover:bg-red-400/10 px-4 py-3 rounded-lg text-sm">
          <LogOut size={16} /> Logout
        </button>
      </aside>

      <main className="flex-1 ml-64 p-8 min-h-screen">
        <header className="flex justify-between items-center mb-8">
          <h2 className="font-orbitron text-2xl text-white capitalize">{tab}</h2>
          {tab === 'products' && (
            <button onClick={openAddProduct} className="btn-neon flex items-center gap-2 text-sm py-2">
              <Plus size={16} /> Add Product
            </button>
          )}
          {tab === 'orders' && (
            <button onClick={handleExport} className="btn-ghost flex items-center gap-2 text-sm py-2">
              <Download size={16} /> Export Excel
            </button>
          )}
        </header>

        {tab === 'analytics' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Revenue', value: formatPrice(kpis.revenue) },
                { label: 'Total Orders', value: kpis.totalOrders },
                { label: 'Pending Orders', value: kpis.pending },
                { label: 'Low Stock Items', value: kpis.lowStock },
              ].map((k) => (
                <div key={k.label} className="glass-card p-5">
                  <p className="text-gray-400 text-sm">{k.label}</p>
                  <p className="font-orbitron text-2xl text-cyan mt-2">{k.value}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="glass-card p-6">
                <h3 className="font-orbitron text-white mb-4">Payment Method Split</h3>
                {[
                  { label: 'COD', count: codCount, color: 'bg-yellow-500' },
                  { label: 'Online', count: onlineCount, color: 'bg-cyan' },
                ].map((p) => (
                  <div key={p.label} className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">{p.label}</span>
                      <span className="text-white">{Math.round((p.count / totalPay) * 100)}% ({p.count})</span>
                    </div>
                    <div className="h-3 bg-navy rounded-full overflow-hidden">
                      <div className={`h-full ${p.color} transition-all duration-1000`} style={{ width: `${(p.count / totalPay) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="glass-card p-6">
                <h3 className="font-orbitron text-white mb-4">Order Status</h3>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((s) => {
                    const count = orders.filter((o) => o.order_status === s).length;
                    return (
                      <span key={s} className={`px-3 py-2 rounded-lg border text-sm ${ORDER_STATUS_COLORS[s]}`}>
                        {s}: {count}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CATEGORIES.map((cat) => {
                const count = products.filter((p) => p.category === cat.id).length;
                const pct = products.length ? (count / products.length) * 100 : 0;
                return (
                  <div key={cat.id} className="glass-card p-4">
                    <p className="text-gray-400 text-sm">{cat.name}</p>
                    <p className="font-orbitron text-cyan text-xl mt-1">{count} products</p>
                    <div className="h-1.5 bg-navy rounded mt-3 overflow-hidden">
                      <div className="h-full bg-cyan transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="glass-card p-6 overflow-x-auto">
              <h3 className="font-orbitron text-white mb-4">Recent Orders</h3>
              <table className="admin-table">
                <thead>
                  <tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map((o) => (
                    <tr key={o.order_id}>
                      <td className="text-cyan font-orbitron">{o.order_id}</td>
                      <td>{o.customer_name}</td>
                      <td>{formatPrice(o.total)}</td>
                      <td><span className={`px-2 py-0.5 rounded text-xs border ${ORDER_STATUS_COLORS[o.order_status]}`}>{o.order_status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <input placeholder="Search orders..." value={orderSearch} onChange={(e) => setOrderSearch(e.target.value)} className="input-glass flex-1 min-w-[200px]" />
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-glass w-40">
                <option value="all">All Statuses</option>
                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <select value={paymentFilter} onChange={(e) => setPaymentFilter(e.target.value)} className="input-glass w-40">
                <option value="all">All Payments</option>
                <option value="COD">COD</option>
                <option value="Online">Online</option>
              </select>
            </div>
            <div className="glass-card overflow-x-auto">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th><th>Customer</th><th>Mobile</th><th>City</th>
                    <th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((o) => (
                    <tr key={o.order_id}>
                      <td className="text-cyan font-orbitron text-xs">{o.order_id}</td>
                      <td>{o.customer_name}</td>
                      <td>{o.mobile}</td>
                      <td>{o.city}</td>
                      <td className="text-xs max-w-[120px] truncate">
                        {Array.isArray(o.items) ? o.items.map((i) => i.name).join(', ') : '—'}
                      </td>
                      <td className="text-cyan">{formatPrice(o.total)}</td>
                      <td>{o.payment_method}</td>
                      <td>
                        <select
                          value={o.order_status}
                          onChange={(e) => handleStatusChange(o.order_id, e.target.value)}
                          className={`text-xs rounded border px-2 py-1 bg-transparent ${ORDER_STATUS_COLORS[o.order_status]}`}
                        >
                          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="text-xs text-gray-500">{new Date(o.created_at).toLocaleDateString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'products' && (
          <div className="space-y-6">
            <p className="text-gray-400">{products.length} products total</p>

            {showProductForm && (
              <div className="glass-card p-6">
                <h3 className="font-orbitron text-white mb-4">{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    ['name', 'Product Name *', 'text'],
                    ['model', 'Model', 'text'],
                    ['brand', 'Brand', 'text'],
                    ['price', 'Price ₹ *', 'number'],
                    ['mrp', 'MRP ₹', 'number'],
                    ['discount_percent', 'Discount %', 'number'],
                    ['stock', 'Stock', 'number'],
                  ].map(([key, label, type]) => (
                    <div key={key}>
                      <label className="text-gray-400 text-xs">{label}</label>
                      <input type={type} className="input-glass mt-1 text-sm" value={productForm[key] ?? ''} onChange={(e) => setProductForm({ ...productForm, [key]: e.target.value })} />
                    </div>
                  ))}
                  <div>
                    <label className="text-gray-400 text-xs">Category</label>
                    <select className="input-glass mt-1 text-sm" value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}>
                      {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 text-gray-400 text-sm cursor-pointer">
                      <input type="checkbox" checked={!!productForm.is_featured} onChange={(e) => setProductForm({ ...productForm, is_featured: e.target.checked })} className="accent-cyan" />
                      Featured Product
                    </label>
                  </div>
                  <div className="md:col-span-3">
                    <label className="text-gray-400 text-xs">Image URL</label>
                    <div className="flex gap-4 mt-1">
                      <input className="input-glass flex-1 text-sm" value={productForm.image_url || ''} onChange={(e) => setProductForm({ ...productForm, image_url: e.target.value })} />
                      {productForm.image_url && (
                        <ProductImage src={productForm.image_url} alt="preview" className="w-16 h-16 object-contain rounded border border-cyan/20" />
                      )}
                    </div>
                  </div>
                  <div className="md:col-span-3">
                    <label className="text-gray-400 text-xs">Description</label>
                    <textarea rows={3} className="input-glass mt-1 text-sm w-full" value={productForm.description || ''} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} />
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <button onClick={saveProduct} className="btn-neon text-sm">{editingProduct ? 'Save Changes' : 'Add Product'}</button>
                  <button onClick={() => setShowProductForm(false)} className="btn-ghost text-sm">Cancel</button>
                </div>
              </div>
            )}

            <div className="glass-card overflow-x-auto">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th><th>Product</th><th>Category</th><th>Price</th>
                    <th>Discount</th><th>Stock</th><th>Featured</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => {
                    const mrp = p.mrp || getMRP(p);
                    const stockColor = p.stock === 0 ? 'text-red-400' : p.stock <= 3 ? 'text-yellow-400' : 'text-green-400';
                    return (
                      <tr key={p.id}>
                        <td><ProductImage src={p.image_url} alt={p.name} className="w-10 h-10 object-contain" /></td>
                        <td><p className="text-white">{p.name}</p><p className="text-gray-500 text-xs">{p.model} / {p.brand}</p></td>
                        <td><span className="text-xs px-2 py-0.5 bg-cyan/10 text-cyan rounded">{p.category}</span></td>
                        <td><span className="text-cyan">{formatPrice(p.price)}</span>{mrp > p.price && <span className="text-gray-500 line-through text-xs block">{formatPrice(mrp)}</span>}</td>
                        <td>{p.discount_percent > 0 ? <span className="text-red-400 text-xs">{p.discount_percent}%</span> : '—'}</td>
                        <td className={stockColor}>{p.stock === 0 ? 'Out' : p.stock <= 3 ? `${p.stock} left!` : p.stock}</td>
                        <td>{p.is_featured ? <Star size={14} className="text-yellow-400 fill-yellow-400" /> : '—'}</td>
                        <td>
                          <div className="flex gap-2">
                            <button onClick={() => openEditProduct(p)} className="p-1 hover:bg-cyan/10 rounded"><Edit size={14} className="text-cyan" /></button>
                            <button onClick={() => deleteProduct(p.id)} className="p-1 hover:bg-red-400/10 rounded"><Trash2 size={14} className="text-red-400" /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
