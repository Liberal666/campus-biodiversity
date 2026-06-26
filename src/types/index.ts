export interface Species {
  id: string;
  name: string;
  latinName: string;
  type: 'plant' | 'animal';
  category: string;
  description: string;
  habitat: string;
  characteristics: string[];
  images: string[];
  status: 'common' | 'rare' | 'protected';
  discoveredBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  username: string;
  password: string;
  role: 'admin' | 'user';
  nickname: string;
  createdAt: string;
}

export interface Submission {
  id: string;
  userId: string;
  username: string;
  speciesName: string;
  type: 'plant' | 'animal';
  location: string;
  description: string;
  images: string[];
  status: 'pending' | 'approved' | 'rejected';
  adminNote?: string;
  createdAt: string;
}
