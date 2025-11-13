
import Image from 'next/image';

// Recebemos 'car' como uma propriedade (prop)
export default function CarCard({ car }) {
  
  // Formata o preço para R$ 00.000,00
  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(car.price);

  return (
    <div className="border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden flex flex-col">
      {}
      <div className="relative w-full h-48">
        <Image
          src={car.imageUrl}
          alt={car.name}
          layout="fill"
          objectFit="cover" 
          className="bg-gray-100" 
        />
      </div>
      
      {}
      <div className="p-4 flex flex-col grow">
        <h3 className="text-lg font-semibold text-gray-800">{car.name}</h3>
        <p className="text-xl font-bold text-gray-900 my-2">
          {formattedPrice}
        </p>

        {}
        <div className="mt-auto pt-4 flex gap-2">
          <button className="flex-1 py-2 px-4 border border-gray-700 text-gray-700 rounded-md font-semibold text-sm hover:bg-gray-100">
            Detalhes
          </button>
          <button className="flex-1 py-2 px-4 bg-gray-800 text-white rounded-md font-semibold text-sm hover:bg-gray-700">
            Simular
          </button>
        </div>
      </div>
    </div>
  );
}