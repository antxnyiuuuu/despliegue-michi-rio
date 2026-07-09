import { useNavigate } from 'react-router-dom'

export function StartPage() {
  const navigate = useNavigate()

  return (
    <main
      className="relative flex min-h-screen w-full overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: "url('/background-start.png')" }}
    >
      {/* Botón posicionado con coordenadas absolutas */}
      <button
        type="button"
        onClick={() => navigate('/niveles')}
        className="absolute transition-transform duration-150 hover:scale-110 active:scale-95"
        style={{ right: '48px', bottom: '48px' }}
      >
        <img
          src="/btn-inicio.png"
          alt="Comenzar"
          className="h-56 w-auto object-contain drop-shadow-[0_10px_20px_rgba(2,132,199,0.4)] sm:h-64"
        />
      </button>
    </main>
  )
}
