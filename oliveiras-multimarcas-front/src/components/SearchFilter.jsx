import { Search, SlidersHorizontal } from 'lucide-react';

export default function SearchFilter() {
  return (
    <div className="container mx-auto px-4 my-8 flex flex-col md:flex-row gap-4">
      
      {/* Barra de Pesquisa (com 'grow' corrigido) */}
      <div className="relative grow">
        <input
          type="text"
          placeholder="Pesquisar por marca, modelo ou ano..."
          className="w-full py-3 pl-12 pr-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
      </div>

      {/* Botão de Filtro */}
      <button className="flex items-center justify-center gap-2 py-3 px-6 bg-white border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50">
        <SlidersHorizontal className="h-5 w-5" />
        <span>Filtros</span>
      </button>
      
    </div>
  );
}