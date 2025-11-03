import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  ShoppingBag,
  TrendingUp,
  Users,
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [recentActivity] = useState([
    { id: '1', type: 'sent', user: 'María González', amount: 25, item: '5kg Papas', time: 'Hace 2 horas' },
    { id: '2', type: 'received', user: 'Carlos Ramos', amount: 30, item: 'Queso fresco', time: 'Hace 5 horas' },
    { id: '3', type: 'sent', user: 'Ana Torres', amount: 15, item: 'Transporte', time: 'Ayer' },
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">
          Bienvenido, {user?.name}
        </h2>
        <p className="text-gray-600">
          Gestiona tus intercambios y Tayacredits
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-emerald-100 p-3 rounded-lg">
              <Activity className="w-6 h-6 text-emerald-600" />
            </div>
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
              +12%
            </span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Balance Total</h3>
          <p className="text-3xl font-bold text-gray-800">{user?.balance} TC</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Ofertas Activas</h3>
          <p className="text-3xl font-bold text-gray-800">8</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-amber-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-amber-600" />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Transacciones</h3>
          <p className="text-3xl font-bold text-gray-800">24</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-violet-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-violet-600" />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Intercambios</h3>
          <p className="text-3xl font-bold text-gray-800">15</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          Actividad Reciente
        </h3>
        <div className="space-y-4">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-lg ${
                  activity.type === 'received'
                    ? 'bg-emerald-100'
                    : 'bg-red-100'
                }`}>
                  {activity.type === 'received' ? (
                    <ArrowDownRight className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-800">
                    {activity.type === 'received' ? 'Recibido de' : 'Enviado a'} {activity.user}
                  </p>
                  <p className="text-sm text-gray-500">{activity.item}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold ${
                  activity.type === 'received'
                    ? 'text-emerald-600'
                    : 'text-red-600'
                }`}>
                  {activity.type === 'received' ? '+' : '-'}{activity.amount} TC
                </p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
