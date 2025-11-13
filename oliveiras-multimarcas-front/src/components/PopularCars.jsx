import CarCard from './CarCard'; 

const popularCars = [
  {
    id: '1',
    name: 'Volkswagen Saveiro',
    price: 90900,
    imageUrl: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400&q=80'
  },
  {
    id: '2',
    name: 'Fiat Strada',
    price: 85500,
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&q=80'
  },
  {
    id: '3',
    name: 'Chevrolet S10',
    price: 120000,
    imageUrl: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&q=80'
  },
];

export default function PopularCars() {
  return (
    <section className="container mx-auto px-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Mais populares
      </h2>

      {}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {}
        {popularCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>

      {}
      <div className="text-center mt-12">
        <button className="py-3 px-16 bg-transparent border-2 border-gray-800 text-gray-800 font-bold rounded-lg hover:bg-gray-800 hover:text-white transition-colors">
          Ver estoque
        </button>
      </div>
    </section>
  );
}