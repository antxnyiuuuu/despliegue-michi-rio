import { useNavigate } from 'react-router-dom'

const LEVELS = [
  { id: 1,  name: 'Chichén Itzá',    img: '/Chichenitza.png'    },
  { id: 2,  name: 'Centro Histórico', img: '/CentroHistorico.png' },
  { id: 3,  name: 'Coliseo Romano',   img: '/ColiseoRomano.png'   },
  { id: 4,  name: 'París',            img: '/Paris.png'           },
  { id: 5,  name: 'Egipto',           img: '/Egitpo.png'          },
  { id: 6,  name: 'NASA',             img: '/Nasa.png'            },
  { id: 7,  name: 'Quito',            img: '/SueloQuito.png'      },
  { id: 8,  name: 'Templo Maya',      img: '/suelochichen.png'    },
  { id: 9,  name: 'Vía Romana',       img: '/SueloRoma.png'       },
  { id: 10, name: 'Misterio',         img: null                   },
]

function getMaxLevel() {
  return Number(localStorage.getItem('maxLevel') || 1)
}

export function LevelSelectPage() {
  const navigate = useNavigate()
  const maxLevel = getMaxLevel()

  const handleLevelClick = (level) => {
    if (level.id > maxLevel) return
    navigate(`/jugar/${level.id}`)
  }

  return (
    <main
      className="relative min-h-screen w-full overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: "url('/background-start.png')" }}
    >
      <div className="absolute inset-0 bg-ocean-900/50 backdrop-blur-sm" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center px-4 py-8">
        {/* Header */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="self-start rounded-full bg-white/80 px-4 py-2 text-sm font-bold text-ocean-800 shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-lg hover:-translate-y-0.5"
        >
          ← Inicio
        </button>

        <h1 className="mt-4 font-display text-4xl font-extrabold text-white drop-shadow-[0_3px_6px_rgba(0,0,0,0.4)] sm:text-5xl">
          Elige tu Aventura
        </h1>
        <p className="mt-2 text-lg font-semibold text-white/80">
          Ayuda a Michi a rescatar los números en cada destino
        </p>

        {/* Grid de niveles */}
        <div className="mt-8 grid w-full grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {LEVELS.map((level, index) => {
            const unlocked = level.id <= maxLevel
            return (
              <button
                key={level.id}
                type="button"
                onClick={() => handleLevelClick(level)}
                disabled={!unlocked}
                className="group relative flex flex-col items-center gap-2 transition-transform duration-200 hover:scale-105 active:scale-95 disabled:pointer-events-none"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                {/* Card */}
                <div
                  className={`relative h-32 w-full overflow-hidden rounded-2xl border-3 shadow-lg transition-all duration-300 sm:h-36 ${
                    unlocked
                      ? 'border-michi-gold-light shadow-[0_6px_20px_rgba(245,158,11,0.4)] group-hover:shadow-[0_10px_30px_rgba(245,158,11,0.5)]'
                      : 'border-white/20 grayscale'
                  }`}
                >
                  {level.img ? (
                    <img
                      src={level.img}
                      alt={level.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-ocean-800/60">
                      <span className="text-3xl">❓</span>
                    </div>
                  )}

                  {/* Overlay oscuro para locked */}
                  {!unlocked && (
                    <div className="absolute inset-0 flex items-center justify-center bg-ocean-900/60">
                      <span className="text-3xl drop-shadow">🔒</span>
                    </div>
                  )}

                  {/* Badge del número */}
                  <div
                    className={`absolute -top-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full text-sm font-extrabold shadow-md ${
                      unlocked
                        ? 'bg-michi-gold text-white'
                        : 'bg-white/30 text-white/70'
                    }`}
                  >
                    {level.id}
                  </div>
                </div>

                {/* Nombre del nivel */}
                <span
                  className={`text-center text-sm font-bold drop-shadow ${
                    unlocked ? 'text-white' : 'text-white/50'
                  }`}
                >
                  {level.name}
                </span>
              </button>
            )
          })}
        </div>

        {/* Footer decorativo */}
        <div className="mt-auto flex items-center gap-3 pt-8">
          <img
            src="/cat_avatar.png"
            alt=""
            aria-hidden="true"
            className="h-12 w-auto cat-bob"
          />
          <p className="text-sm font-semibold text-white/60">
            Completa niveles para desbloquear nuevos destinos
          </p>
        </div>
      </div>
    </main>
  )
}
