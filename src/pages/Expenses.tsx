import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useFinancialData, Expense } from '../hooks/useFinancialData';
import { Modal } from '../components/Modal';
import { formatCurrency } from '../lib/utils';
import { CATEGORIES } from '../lib/constants';

export function Expenses() {
  const {
    getCurrentMonthData,
    getMonthExpenses,
    addExpense,
    updateExpense,
    deleteExpense,
  } = useFinancialData();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [filterText, setFilterText] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterType, setFilterType] = useState('');

  const monthData = getCurrentMonthData();
  const expenses = monthData ? getMonthExpenses(monthData.id) : [];

  const filteredExpenses = expenses.filter((e) => {
    if (filterText && !e.description.toLowerCase().includes(filterText.toLowerCase())) {
      return false;
    }
    if (filterCategory && e.category !== filterCategory) return false;
    if (filterType === 'true' && !e.is_fixed) return false;
    if (filterType === 'false' && e.is_fixed) return false;
    return true;
  });

  const totalFixed = expenses.filter((e) => e.is_fixed).reduce((sum, e) => sum + e.amount, 0);
  const totalVariable = expenses.filter((e) => !e.is_fixed).reduce((sum, e) => sum + e.amount, 0);

  const handleOpenModal = (expense?: Expense) => {
    setEditingExpense(expense || null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingExpense(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!monthData) return;

    const formData = new FormData(e.currentTarget);
    const data = {
      month_id: monthData.id,
      date: formData.get('date') as string,
      amount: parseFloat(formData.get('amount') as string),
      description: formData.get('description') as string,
      category: formData.get('category') as string,
      subcategory: (formData.get('subcategory') as string) || null,
      is_fixed: formData.get('is_fixed') === 'on',
      note: (formData.get('note') as string) || null,
    };

    if (editingExpense) {
      await updateExpense(editingExpense.id, data);
    } else {
      await addExpense(data);
    }

    handleCloseModal();
  };

  const handleDelete = async (id: string) => {
    if (confirm('Deseja remover este lançamento?')) {
      await deleteExpense(id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 items-center">
        <input
          type="text"
          placeholder="Buscar descrição..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          className="flex-1 min-w-[200px] bg-[#111820] border border-[#243548] rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0] transition-colors"
        />
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="bg-[#111820] border border-[#243548] rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0]"
        >
          <option value="">Todas as categorias</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.key} value={cat.key}>{cat.label}</option>
          ))}
        </select>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="bg-[#111820] border border-[#243548] rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0]"
        >
          <option value="">Fixo + Variável</option>
          <option value="true">Só fixos</option>
          <option value="false">Só variáveis</option>
        </select>
        <span className="text-xs text-gray-600 font-mono">
          {filteredExpenses.length} lançamento(s)
        </span>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-4 py-2 bg-[#3de8b0] text-[#081810] font-semibold rounded-lg hover:bg-[#2ecfa0] transition-colors"
        >
          <Plus className="w-4 h-4" />
          Novo
        </button>
      </div>

      <div className="bg-[#111820] border border-[#1e2d40] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto max-h-[460px]">
          <table className="w-full">
            <thead className="sticky top-0 bg-[#111820]">
              <tr className="border-b border-[#1e2d40]">
                <th className="text-left px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-gray-600">Data</th>
                <th className="text-left px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-gray-600">Descrição</th>
                <th className="text-left px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-gray-600">Categoria</th>
                <th className="text-left px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-gray-600">Tipo</th>
                <th className="text-right px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-gray-600">Valor</th>
                <th className="text-right px-4 py-3 text-[10px] font-mono uppercase tracking-wider text-gray-600">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.map((expense) => {
                const category = CATEGORIES.find((c) => c.key === expense.category);
                return (
                  <tr key={expense.id} className="border-b border-[#1e2d40] hover:bg-[#182030] transition-colors">
                    <td className="px-4 py-3 text-xs text-gray-500 font-mono">{expense.date}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium">{expense.description}</div>
                      {expense.note && <div className="text-xs text-gray-500 mt-0.5">{expense.note}</div>}
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm">{category?.label || expense.category}</div>
                      {expense.subcategory && <div className="text-xs text-gray-500">{expense.subcategory}</div>}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500">
                      {expense.is_fixed ? <span className="text-[#ffc94a]">Fixo</span> : 'Variável'}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-mono text-[#ff5f6d]">{formatCurrency(expense.amount)}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex gap-1 justify-end">
                        <button
                          onClick={() => handleOpenModal(expense)}
                          className="p-2 rounded-lg bg-[#182030] hover:bg-[#1e2a3a] transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(expense.id)}
                          className="p-2 rounded-lg bg-[#ff5f6d]/10 text-[#ff5f6d] hover:bg-[#ff5f6d]/20 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredExpenses.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                    Nenhum lançamento encontrado
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-[#111820] border border-[#1e2d40] rounded-xl p-4">
          <div className="text-[10px] text-gray-600 uppercase tracking-wider mb-1 font-mono">Gastos Fixos</div>
          <div className="text-lg font-bold text-[#ffc94a]" style={{ fontFamily: 'Syne' }}>{formatCurrency(totalFixed)}</div>
        </div>
        <div className="bg-[#111820] border border-[#1e2d40] rounded-xl p-4">
          <div className="text-[10px] text-gray-600 uppercase tracking-wider mb-1 font-mono">Gastos Variáveis</div>
          <div className="text-lg font-bold text-[#ff5f6d]" style={{ fontFamily: 'Syne' }}>{formatCurrency(totalVariable)}</div>
        </div>
        <div className="bg-[#111820] border border-[#1e2d40] rounded-xl p-4">
          <div className="text-[10px] text-gray-600 uppercase tracking-wider mb-1 font-mono">Total Geral</div>
          <div className="text-lg font-bold" style={{ fontFamily: 'Syne' }}>{formatCurrency(totalFixed + totalVariable)}</div>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingExpense ? 'Editar Lançamento' : 'Novo Lançamento'}
        footer={
          <>
            <button
              type="button"
              onClick={handleCloseModal}
              className="px-4 py-2 bg-[#182030] text-white border border-[#243548] rounded-lg hover:bg-[#1e2a3a] transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              form="expense-form"
              className="px-4 py-2 bg-[#3de8b0] text-[#081810] font-semibold rounded-lg hover:bg-[#2ecfa0] transition-colors"
            >
              Salvar
            </button>
          </>
        }
      >
        <form id="expense-form" onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">Data</label>
              <input
                type="date"
                name="date"
                defaultValue={editingExpense?.date || new Date().toISOString().split('T')[0]}
                required
                className="w-full bg-[#111820] border border-[#243548] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0]"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">Valor (R$)</label>
              <input
                type="number"
                name="amount"
                step="0.01"
                defaultValue={editingExpense?.amount}
                placeholder="0,00"
                required
                className="w-full bg-[#111820] border border-[#243548] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0]"
              />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">Descrição</label>
            <input
              type="text"
              name="description"
              defaultValue={editingExpense?.description}
              placeholder="Ex: Aluguel, Mercado, Netflix..."
              required
              className="w-full bg-[#111820] border border-[#243548] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">Categoria</label>
              <select
                name="category"
                defaultValue={editingExpense?.category || 'outros'}
                className="w-full bg-[#111820] border border-[#243548] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.key} value={cat.key}>{cat.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">Subcategoria</label>
              <input
                type="text"
                name="subcategory"
                defaultValue={editingExpense?.subcategory || ''}
                placeholder="Ex: Supermercado Extra"
                className="w-full bg-[#111820] border border-[#243548] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0]"
              />
            </div>
          </div>
          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="is_fixed"
                defaultChecked={editingExpense?.is_fixed}
                className="w-4 h-4 accent-[#3de8b0] cursor-pointer"
              />
              <span className="text-sm">Gasto fixo (recorrente mensalmente)</span>
            </label>
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-500 mb-2">Observação</label>
            <textarea
              name="note"
              rows={2}
              defaultValue={editingExpense?.note || ''}
              placeholder="Detalhes opcionais..."
              className="w-full bg-[#111820] border border-[#243548] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#3de8b0] resize-none"
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
