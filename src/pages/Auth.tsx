import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) throw error;
        navigate('/dashboard');
      } else {
        if (!fullName.trim()) {
          throw new Error('Por favor, informe seu nome');
        }
        const { error } = await signUp(email, password, fullName);
        if (error) throw error;
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocorreu um erro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080b10] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Syne' }}>
            Finança<span className="text-[#3de8b0]">Viva</span>
          </h1>
          <p className="text-sm text-gray-500" style={{ fontFamily: 'JetBrains Mono' }}>
            PRO · CONTROLE FINANCEIRO
          </p>
        </div>

        <div className="bg-[#0d1117] border border-[#1e2d40] rounded-2xl p-8">
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all ${
                isLogin
                  ? 'bg-[#3de8b0] text-[#081810]'
                  : 'bg-[#111820] text-gray-400 hover:text-white'
              }`}
            >
              Entrar
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all ${
                !isLogin
                  ? 'bg-[#3de8b0] text-[#081810]'
                  : 'bg-[#111820] text-gray-400 hover:text-white'
              }`}
            >
              Criar Conta
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
                  Nome Completo
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[#111820] border border-[#243548] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#3de8b0] transition-colors"
                  placeholder="Seu nome"
                  required={!isLogin}
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#111820] border border-[#243548] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#3de8b0] transition-colors"
                placeholder="seu@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 mb-2">
                Senha
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#111820] border border-[#243548] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#3de8b0] transition-colors"
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>

            {error && (
              <div className="bg-[#ff5f6d]/10 border border-[#ff5f6d]/20 rounded-lg p-3 text-sm text-[#ff5f6d]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#3de8b0] text-[#081810] font-semibold py-3 rounded-lg hover:bg-[#2ecfa0] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processando...' : isLogin ? 'Entrar' : 'Criar Conta'}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Gerencie suas finanças com inteligência e segurança
        </p>
      </div>
    </div>
  );
}
