import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, MapPin, Shield, Save } from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    location: user?.location || '',
    userType: user?.userType || 'consumer'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEditing(false);
    alert('Perfil actualizado exitosamente (demo)');
  };

  const getUserTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      farmer: 'Agricultor',
      merchant: 'Comerciante',
      consumer: 'Consumidor/Familia'
    };
    return types[type] || type;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Mi Perfil</h2>
        <p className="text-gray-600">Administra tu información personal</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex flex-col items-center">
              <div className="bg-gradient-to-br from-emerald-100 to-teal-100 p-6 rounded-full mb-4">
                <User className="w-16 h-16 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">{user?.name}</h3>
              <p className="text-sm text-gray-600 mb-4 capitalize">
                {getUserTypeLabel(user?.userType || '')}
              </p>
              <div className="w-full space-y-3">
                <div className="bg-emerald-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-600 mb-1">Balance Actual</p>
                  <p className="text-3xl font-bold text-emerald-600">{user?.balance} TC</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-600 mb-1">Verificación</p>
                  <div className="flex items-center justify-center text-blue-600">
                    <Shield className="w-5 h-5 mr-2" />
                    <span className="font-medium">Verificado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-800">Información Personal</h3>
              {!editing && (
                <button
                  onClick={() => setEditing(true)}
                  className="text-emerald-600 hover:text-emerald-700 font-medium text-sm"
                >
                  Editar
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2" />
                    Nombre Completo
                  </div>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-gray-50 disabled:text-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 mr-2" />
                    Correo Electrónico
                  </div>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-gray-50 disabled:text-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    Ubicación
                  </div>
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-gray-50 disabled:text-gray-600"
                  placeholder="Ciudad, País"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tipo de Usuario
                </label>
                <select
                  value={formData.userType}
                  onChange={(e) => setFormData({ ...formData, userType: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none disabled:bg-gray-50 disabled:text-gray-600"
                >
                  <option value="consumer">Consumidor/Familia</option>
                  <option value="farmer">Agricultor</option>
                  <option value="merchant">Comerciante</option>
                </select>
              </div>

              {editing && (
                <div className="flex space-x-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-medium flex items-center justify-center space-x-2 transition"
                  >
                    <Save className="w-5 h-5" />
                    <span>Guardar Cambios</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-medium transition"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </form>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mt-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Estadísticas de Actividad</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Transacciones Totales</p>
                <p className="text-2xl font-bold text-gray-800">24</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Intercambios</p>
                <p className="text-2xl font-bold text-gray-800">15</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Ofertas Publicadas</p>
                <p className="text-2xl font-bold text-gray-800">8</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Reputación</p>
                <p className="text-2xl font-bold text-gray-800">4.8/5</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
