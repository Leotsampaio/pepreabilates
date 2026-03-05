import { Plus } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center  py-20 px-4">

      {/* título */}
      <h1 className="font-bold text-4xl text-gray-800 mb-6">
        Buscar paciente
      </h1>

      {/* input */}
      <input
        type="text"
        placeholder="Digite o nome do paciente..."
        className="
          w-full max-w-xl
          rounded-xl
          border border-gray-100
          px-4 py-3
          text-gray-700
          shadow-md
          bg-white
          outline-none
          focus:border-pink-500
          focus:ring-2 focus:ring-pink-300
          transition
        "
      />

      {/* divisor */}
      <div className="my-8 w-full max-w-xl flex items-center gap-4">
        <div className="flex-1 h-0.5 bg-pink-300"></div>
        <p className="text-gray-500 text-sm font-medium">ou</p>
        <div className="flex-1 h-0.5 bg-pink-300"></div>
      </div>

      {/* container dos botões */}
      <div className="flex flex-col gap-10 ">

        {/* botão adicionar paciente */}
        <button
          className="
            group 
            p-4 
            border border-gray-300
            rounded-xl
            font-semibold
            text-gray-800
            hover:bg-pink-500 hover:text-white
            transition-all
            shadow-md hover:shadow-md
            flex items-center justify-center gap-3
            text-2xl
          "
        >
          Adicionar paciente
          <Plus className="text-gray-700 group-hover:text-white transition scale-90" />
        </button>

        {/* botão declaração */}
        <button
          className="
            group
            border border-gray-300
            p-4
            px-16
            rounded-xl
            font-semibold
            text-black
            hover:bg-pink-500 hover:text-white
            transition-all
            shadow-md hover:shadow-md
            flex items-center justify-center
            text-2xl
          "
        >
          Declaração de comparecimento
        </button>
      </div>
    </main>
  );
}
