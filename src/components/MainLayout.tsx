import { useState } from 'react';
import { LayoutDashboard, Store, Package, History, User } from 'lucide-react';
import Navbar from './Navbar';
import Dashboard from './Dashboard';
import Marketplace from './Marketplace';
import MyProducts from './MyProducts';
import Transactions from './Transactions';
import Profile from './Profile';

export default function MainLayout() {
  const [currentView, setCurrentView] = useState('dashboard');

  const navItems = [
    { id: 'dashboard', label: 'Panel', icon: LayoutDashboard },
    { id: 'marketplace', label: 'Mercado', icon: Store },
    { id: 'myproducts', label: 'Mis Ofertas', icon: Package },
    { id: 'transactions', label: 'Transacciones', icon: History },
    { id: 'profile', label: 'Perfil', icon: User }
  ];

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'marketplace':
        return <Marketplace />;
      case 'myproducts':
        return <MyProducts />;
      case 'transactions':
        return <Transactions />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="flex">
        <aside className="hidden md:block w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)] fixed left-0 top-16">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 md:ml-64 p-6">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </main>

        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
          <nav className="flex justify-around p-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`flex flex-col items-center p-2 rounded-lg transition ${
                    isActive
                      ? 'text-emerald-600'
                      : 'text-gray-600'
                  }`}
                >
                  <Icon className="w-6 h-6 mb-1" />
                  <span className="text-xs">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
