export interface User {
  id: string;
  name: string;
  email: string;
  userType: 'farmer' | 'merchant' | 'consumer';
  balance: number;
  avatar?: string;
  location?: string;
}

export interface Product {
  id: string;
  userId: string;
  userName: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  available: boolean;
  createdAt: Date;
}

export interface Transaction {
  id: string;
  fromUserId: string;
  fromUserName: string;
  toUserId: string;
  toUserName: string;
  productId: string;
  productTitle: string;
  amount: number;
  timestamp: Date;
  blockchainHash: string;
}
