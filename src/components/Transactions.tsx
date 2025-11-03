import { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Hash, Calendar, User } from 'lucide-react';
import { Transaction } from '../types';

export default function Transactions() {
  const [transactions] = useState<Transaction[]>([
    {
      id: '1',
      fromUserId: '2',
      fromUserName: 'María González',
      toUserId: '1',
      toUserName: 'Usuario Demo',
      productId: '1',
      productTitle: '5kg de Maíz Orgánico',
      amount: 20,
      timestamp: new Date('2025-11-03T10:30:00'),
      blockchainHash: '0x7f9fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a91385'
    },
    {
      id: '2',
      fromUserId: '1',
      fromUserName: 'Usuario Demo',
      toUserId: '3',
      toUserName: 'Carlos Ramos',
      productId: '2',
      productTitle: 'Queso Andino 2kg',
      amount: 40,
      timestamp: new Date('2025-11-02T15:45:00'),
      blockchainHash: '0x8a0fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a92486'
    },
    {
      id: '3',
      fromUserId: '1',
      fromUserName: 'Usuario Demo',
      toUserId: '4',
      toUserName: 'Ana Torres',
      productId: '3',
      productTitle: 'Servicio de Transporte',
      amount: 15,
      timestamp: new Date('2025-11-02T09:20:00'),
      blockchainHash: '0x9b1fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a93587'
    },
    {
      id: '4',
      fromUserId: '5',
      fromUserName: 'Pedro Mamani',
      toUserId: '1',
      toUserName: 'Usuario Demo',
      productId: '4',
      productTitle: 'Textiles Andinos',
      amount: 50,
      timestamp: new Date('2025-11-01T14:10:00'),
      blockchainHash: '0xac2fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a94688'
    },
    {
      id: '5',
      fromUserId: '1',
      fromUserName: 'Usuario Demo',
      toUserId: '6',
      toUserName: 'Rosa Quispe',
      productId: '5',
      productTitle: '8kg de Quinua Blanca',
      amount: 35,
      timestamp: new Date('2025-10-31T11:35:00'),
      blockchainHash: '0xbd3fade1c0d57a7af66ab4ead79fade1c0d57a7af66ab4ead7c2c2eb7b11a95789'
    }
  ]);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-PE', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const isReceived = (transaction: Transaction) => {
    return transaction.toUserId === '1';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-1">Historial de Transacciones</h2>
        <p className="text-gray-600">Todas tus transacciones registradas en blockchain</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Total Recibido</p>
              <p className="text-2xl font-bold text-emerald-600">+70 TC</p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-orange-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Total Enviado</p>
              <p className="text-2xl font-bold text-red-600">-90 TC</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Transacciones</p>
              <p className="text-2xl font-bold text-blue-600">{transactions.length}</p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {transactions.map((transaction) => {
            const received = isReceived(transaction);
            return (
              <div key={transaction.id} className="p-6 hover:bg-gray-50 transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${
                      received
                        ? 'bg-emerald-100'
                        : 'bg-red-100'
                    }`}>
                      {received ? (
                        <ArrowDownRight className="w-6 h-6 text-emerald-600" />
                      ) : (
                        <ArrowUpRight className="w-6 h-6 text-red-600" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg mb-1">
                        {transaction.productTitle}
                      </h3>
                      <div className="flex items-center text-sm text-gray-600 mb-2">
                        <User className="w-4 h-4 mr-1" />
                        <span>
                          {received ? `De: ${transaction.fromUserName}` : `Para: ${transaction.toUserName}`}
                        </span>
                      </div>
                      <div className="flex items-center text-xs text-gray-500">
                        <Calendar className="w-3 h-3 mr-1" />
                        <span>{formatDate(transaction.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl font-bold ${
                      received
                        ? 'text-emerald-600'
                        : 'text-red-600'
                    }`}>
                      {received ? '+' : '-'}{transaction.amount} TC
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center text-xs text-gray-500">
                    <Hash className="w-3 h-3 mr-1" />
                    <span className="font-mono truncate">
                      Blockchain: {transaction.blockchainHash}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
