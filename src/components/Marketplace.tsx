import { useState } from 'react';
import { Search, Package, MapPin, Calendar } from 'lucide-react';
import { Product } from '../types';

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [products] = useState<Product[]>([
    {
      id: '1',
      userId: '2',
      userName: 'María González',
      title: '5kg de Maíz Orgánico',
      description: 'Maíz fresco de cultivo tradicional, ideal para consumo familiar',
      price: 20,
      category: 'Agricultura',
      available: true,
      createdAt: new Date()
    },
    {
      id: '2',
      userId: '3',
      userName: 'Carlos Ramos',
      title: 'Queso Andino 2kg',
      description: 'Queso artesanal de leche de vaca, curado por 30 días',
      price: 40,
      category: 'Lácteos',
      available: true,
      createdAt: new Date()
    },
    {
      id: '3',
      userId: '4',
      userName: 'Ana Torres',
      title: 'Servicio de Transporte Local',
      description: 'Transporte dentro de la ciudad para productos agrícolas',
      price: 15,
      category: 'Servicios',
      available: true,
      createdAt: new Date()
    },
    {
      id: '4',
      userId: '5',
      userName: 'Pedro Mamani',
      title: 'Textiles Andinos',
      description: 'Mantas tejidas a mano con lana de alpaca',
      price: 50,
      category: 'Artesanías',
      available: true,
      createdAt: new Date()
    },
    {
      id: '5',
      userId: '6',
      userName: 'Rosa Quispe',
      title: '8kg de Quinua Blanca',
      description: 'Quinua premium de las tierras altas del Cusco',
      price: 35,
      category: 'Agricultura',
      available: true,
      createdAt: new Date()
    },
    {
      id: '6',
      userId: '7',
      userName: 'Luis Huamán',
      title: 'Miel de Abeja Natural',
      description: 'Miel pura de flores silvestres, 1 litro',
      price: 28,
      category: 'Otros',
      available: true,
      createdAt: new Date()
    }
  ]);

  const categories = ['Todos', 'Agricultura', 'Lácteos', 'Servicios', 'Artesanías', 'Otros'];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleExchange = (product: Product) => {
    alert(`Intercambio iniciado con ${product.userName} por ${product.title}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Mercado</h2>
        <p className="text-gray-600">Explora productos y servicios de la comunidad</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar productos o servicios..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition ${
                  selectedCategory === category
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.length === 0 ? (
          <div className="col-span-full bg-white rounded-xl p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No se encontraron resultados</p>
          </div>
        ) : (
          filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
              <div className="h-48 bg-gradient-to-br from-teal-100 to-cyan-100 flex items-center justify-center">
                <Package className="w-20 h-20 text-teal-600 opacity-50" />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg mb-1">{product.title}</h3>
                    <div className="flex items-center text-sm text-gray-500 mb-2">
                      <MapPin className="w-3 h-3 mr-1" />
                      <span>{product.userName}</span>
                    </div>
                  </div>
                  <span className="bg-emerald-100 text-emerald-700 text-sm font-bold px-3 py-1 rounded-lg">
                    {product.price} TC
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center text-xs text-gray-500">
                    <Calendar className="w-3 h-3 mr-1" />
                    <span>{product.category}</span>
                  </div>
                  <button
                    onClick={() => handleExchange(product)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                  >
                    Intercambiar
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
