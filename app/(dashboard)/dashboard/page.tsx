"use client";

export default function DashboardPage() {
  return (
    <div className="w-full bg-linear-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Quadro de Tarefas</h1>
      </div>

      {/* Kanban Columns */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Coluna: To Do */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700">A fazer</h2>
            <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-sm font-medium">
              0
            </span>
          </div>

          {/* Cards de tarefas - estrutura para você implementar */}
          <div className="space-y-3">
            {/* Exemplo de card - você vai criar dinamicamente */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <h3 className="font-semibold text-gray-900 mb-2">
                Tarefa exemplo
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Descrição da tarefa aqui
              </p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">Data</span>
                <span className="bg-blue-200 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                  Prioridade
                </span>
              </div>
            </div>

            {/* Espaço para adicionar mais cards dinamicamente */}
            {/* Você vai mapear um array de tarefas aqui */}
          </div>
        </div>

        {/* Coluna: In Progress */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700">
              Em Progresso
            </h2>
            <span className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded-full text-sm font-medium">
              0
            </span>
          </div>

          <div className="space-y-3">
            {/* Cards de tarefas em progresso */}
            {/* Estrutura similar - você implementa a lógica */}
          </div>
        </div>

        {/* Coluna: Done */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700">Concluidas</h2>
            <span className="bg-green-200 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
              0
            </span>
          </div>

          <div className="space-y-3">
            {/* Cards de tarefas concluídas */}
            {/* Estrutura similar - você implementa a lógica */}
          </div>
        </div>
        {/* Coluna: Em Teste */}
        <div className="bg-white rounded-lg shadow-md p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-700">Em Teste</h2>
            <span className="bg-green-200 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
              0
            </span>
          </div>

          <div className="space-y-3 cursor-pointer">
            {/* Cards de tarefas concluídas */}
            {/* Estrutura similar - você implementa a lógica */}
          </div>
        </div>
      </div>
    </div>
  );
}
