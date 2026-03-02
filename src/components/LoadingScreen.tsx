export function LoadingScreen() {
  return (
    <div className="min-h-screen bg-[#080b10] flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3de8b0] mx-auto mb-4" />
        <p className="text-gray-500">Carregando...</p>
      </div>
    </div>
  );
}
