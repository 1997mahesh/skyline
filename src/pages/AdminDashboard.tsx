import React from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, Package, ShoppingBag, Users, Settings, TrendingUp, AlertTriangle, DollarSign } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 2000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 1890 },
  { name: 'Sat', sales: 2390 },
  { name: 'Sun', sales: 3490 },
];

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = React.useState<any>(null);

  React.useEffect(() => {
    fetch('/api/admin/stats', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('skyline_auth') ? JSON.parse(localStorage.getItem('skyline_auth')!).token : ''}` }
    })
    .then(res => res.json())
    .then(data => setStats(data));
  }, []);

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" />;
  }

  return (
    <div className="flex min-h-screen bg-bg-dark">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 p-6 space-y-8 hidden lg:block">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-black font-bold">S</div>
          <span className="font-bold tracking-tight">Admin Console</span>
        </div>
        
        <nav className="space-y-2">
          <button className="w-full flex items-center space-x-3 px-4 py-2 bg-primary/10 text-primary rounded-lg">
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-4 py-2 text-stone-400 hover:bg-white/5 rounded-lg">
            <Package className="w-5 h-5" />
            <span>Products</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-4 py-2 text-stone-400 hover:bg-white/5 rounded-lg">
            <ShoppingBag className="w-5 h-5" />
            <span>Orders</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-4 py-2 text-stone-400 hover:bg-white/5 rounded-lg">
            <Users className="w-5 h-5" />
            <span>Customers</span>
          </button>
          <button className="w-full flex items-center space-x-3 px-4 py-2 text-stone-400 hover:bg-white/5 rounded-lg">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-2xl font-bold">Overview</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-stone-500">Last updated: {new Date().toLocaleTimeString()}</span>
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10" />
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="glass-card p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">
                <DollarSign className="w-6 h-6" />
              </div>
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-stone-500 text-sm">Total Revenue</p>
            <h3 className="text-2xl font-bold">₹{stats?.revenue || 0}</h3>
          </div>
          
          <div className="glass-card p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
                <ShoppingBag className="w-6 h-6" />
              </div>
            </div>
            <p className="text-stone-500 text-sm">Total Orders</p>
            <h3 className="text-2xl font-bold">{stats?.orders || 0}</h3>
          </div>

          <div className="glass-card p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-purple-500/10 text-purple-500 rounded-lg">
                <Users className="w-6 h-6" />
              </div>
            </div>
            <p className="text-stone-500 text-sm">Customers</p>
            <h3 className="text-2xl font-bold">{stats?.customers || 0}</h3>
          </div>

          <div className="glass-card p-6 border-red-500/20">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-red-500/10 text-red-500 rounded-lg">
                <AlertTriangle className="w-6 h-6" />
              </div>
            </div>
            <p className="text-stone-500 text-sm">Low Stock Items</p>
            <h3 className="text-2xl font-bold text-red-400">{stats?.lowStock || 0}</h3>
          </div>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="glass-card p-6">
            <h3 className="font-bold mb-6">Sales Performance</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#171717', border: '1px solid #333' }}
                    itemStyle={{ color: '#f59e0b' }}
                  />
                  <Bar dataKey="sales" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="font-bold mb-6">Order Trends</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#171717', border: '1px solid #333' }}
                    itemStyle={{ color: '#10b981' }}
                  />
                  <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
