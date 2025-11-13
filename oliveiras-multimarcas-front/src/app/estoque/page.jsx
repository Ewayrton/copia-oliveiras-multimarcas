'use client';

import { useState, useEffect, useCallback } from 'react';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import VehicleGrid from '@/components/VehicleGrid';
import Footer from '@/components/Footer';

const VEHICLES = [
  {
    id: '1',
    name: 'Volkswagen Saveiro',
    brand: 'Volkswagen',
    model: 'Saveiro',
    year: 2023,
    price: 90900,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400&q=80'
  },
  {
    id: '2',
    name: 'Fiat Strada',
    brand: 'Fiat',
    model: 'Strada',
    year: 2023,
    price: 85500,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&q=80'
  },
  {
    id: '3',
    name: 'Chevrolet S10',
    brand: 'Chevrolet',
    model: 'S10',
    year: 2023,
    price: 120000,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&q=80'
  },
  {
    id: '4',
    name: 'Toyota Hilux',
    brand: 'Toyota',
    model: 'Hilux',
    year: 2023,
    price: 180000,
    image: 'https://images.unsplash.com/photo-1523983302122-73e869e1f850?w=400&q=80'
  },
  {
    id: '5',
    name: 'Ford Ranger',
    brand: 'Ford',
    model: 'Ranger',
    year: 2023,
    price: 150000,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&q=80'
  },
  {
    id: '6',
    name: 'Nissan Frontier',
    brand: 'Nissan',
    model: 'Frontier',
    year: 2023,
    price: 140000,
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&q=80'
  }
];

export default function EstoquePage() {
  const [vehicles, setVehicles] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setVehicles(VEHICLES);
  }, []);

  const filteredVehicles = vehicles.filter(vehicle =>
    vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vehicle.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vehicle.model.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <SearchBar onSearch={handleSearch} />
      
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-8">Mais populares</h2>
        <VehicleGrid vehicles={filteredVehicles} />
      </main>
      
      <Footer />
    </div>
  );
}
