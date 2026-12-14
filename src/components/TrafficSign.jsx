import React from 'react'

/**
 * Renderiza placas oficiais do trânsito brasileiro (CTB/CONTRAN) em SVG vetorial nítido.
 */
export default function TrafficSign({ code, size = 96, className = '' }) {
  const s = size

  // Placas de Regulamentação (formato especial ou circular)
  const renderRegCircle = (children, hasSlash = false, hasCross = false) => (
    <svg width={s} height={s} viewBox="0 0 100 100" className={className} role="img" aria-label={`Placa ${code}`}>
      <circle cx="50" cy="50" r="46" fill="#ffffff" stroke="#dc2626" strokeWidth="8" />
      {children}
      {hasSlash && (
        <line x1="20" y1="20" x2="80" y2="80" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
      )}
      {hasCross && (
        <>
          <line x1="20" y1="20" x2="80" y2="80" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <line x1="80" y1="20" x2="20" y2="80" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
        </>
      )}
    </svg>
  )

  // Placas de Advertência (Losango Amarelo)
  const renderWarningDiamond = (children) => (
    <svg width={s} height={s} viewBox="0 0 100 100" className={className} role="img" aria-label={`Placa ${code}`}>
      <g transform="translate(50,50) rotate(45)">
        <rect x="-34" y="-34" width="68" height="68" rx="6" fill="#facc15" stroke="#111827" strokeWidth="4.5" />
        <rect x="-30" y="-30" width="60" height="60" rx="4" fill="none" stroke="#facc15" strokeWidth="1.5" />
      </g>
      {children}
    </svg>
  )

  switch (code) {
    case 'R-1': // PARE (Octógono)
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} role="img" aria-label="Placa R-1 Parada Obrigatória">
          <polygon
            points="31,6 69,6 94,31 94,69 69,94 31,94 6,69 6,31"
            fill="#dc2626"
            stroke="#ffffff"
            strokeWidth="3"
          />
          <polygon
            points="33,10 67,10 90,33 90,67 67,90 33,90 10,67 10,33"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <text x="50" y="59" textAnchor="middle" fill="#ffffff" fontWeight="900" fontSize="24" fontFamily="sans-serif" letterSpacing="1">
            PARE
          </text>
        </svg>
      )

    case 'R-2': // Dê a Preferência (Triângulo Invertido)
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" className={className} role="img" aria-label="Placa R-2 Dê a Preferência">
          <polygon
            points="10,16 90,16 50,88"
            fill="#ffffff"
            stroke="#dc2626"
            strokeWidth="9"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'R-3': // Sentido Proibido
      return renderRegCircle(
        <g fill="#111827">
          <rect x="45" y="34" width="10" height="38" rx="1" />
          <polygon points="50,18 34,38 66,38" />
        </g>,
        true
      )

    case 'R-5a': // Proibido Retornar à Esquerda
      return renderRegCircle(
        <g fill="none" stroke="#111827" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M62 72 V42 A14 14 0 0 0 34 42 V60" />
          <polyline points="24,52 34,64 44,52" />
        </g>,
        true
      )

    case 'R-6a': // Proibido Estacionar
      return renderRegCircle(
        <text x="50" y="68" textAnchor="middle" fill="#111827" fontWeight="900" fontSize="50" fontFamily="sans-serif">
          E
        </text>,
        true
      )

    case 'R-6b': // Estacionamento Regulamentado
      return renderRegCircle(
        <text x="50" y="68" textAnchor="middle" fill="#111827" fontWeight="900" fontSize="50" fontFamily="sans-serif">
          E
        </text>
      )

    case 'R-6c': // Proibido Parar e Estacionar
      return renderRegCircle(
        <text x="50" y="68" textAnchor="middle" fill="#111827" fontWeight="900" fontSize="50" fontFamily="sans-serif">
          E
        </text>,
        false,
        true
      )

    case 'R-7': // Proibido Ultrapassar
      return renderRegCircle(
        <g>
          {/* Carro esquerdo (vermelho/ultrapassando) */}
          <rect x="24" y="42" width="18" height="24" rx="4" fill="#dc2626" />
          <rect x="27" y="46" width="12" height="6" rx="1" fill="#ffffff" />
          {/* Carro direito (preto) */}
          <rect x="56" y="42" width="18" height="24" rx="4" fill="#111827" />
          <rect x="59" y="46" width="12" height="6" rx="1" fill="#ffffff" />
        </g>,
        true
      )

    case 'R-19': // Velocidade Máxima Permitida (80 km/h)
      return renderRegCircle(
        <g>
          <text x="50" y="58" textAnchor="middle" fill="#111827" fontWeight="900" fontSize="34" fontFamily="sans-serif">
            80
          </text>
          <text x="50" y="75" textAnchor="middle" fill="#111827" fontWeight="700" fontSize="13" fontFamily="sans-serif">
            km/h
          </text>
        </g>
      )

    case 'R-28': // Duplo Sentido de Circulação
      return renderRegCircle(
        <g fill="#111827">
          {/* Seta para baixo (esquerda) */}
          <rect x="33" y="28" width="7" height="32" />
          <polygon points="36.5,74 25,57 48,57" />
          {/* Seta para cima (direita) */}
          <rect x="60" y="40" width="7" height="32" />
          <polygon points="63.5,26 52,43 75,43" />
        </g>
      )

    case 'R-24a': // Sentido de Circulação da Via/Pista
      return renderRegCircle(
        <g fill="#111827">
          <rect x="26" y="45" width="34" height="10" />
          <polygon points="76,50 56,34 56,66" />
        </g>
      )

    case 'A-1b': // Curva Acentuada à Direita
      return renderWarningDiamond(
        <g fill="none" stroke="#111827" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 72 V44 H64" />
          <polyline points="56,34 67,44 56,54" />
        </g>
      )

    case 'A-6': // Cruzamento de Vias
      return renderWarningDiamond(
        <g stroke="#111827" strokeWidth="8" strokeLinecap="square">
          <line x1="50" y1="26" x2="50" y2="74" />
          <line x1="26" y1="50" x2="74" y2="50" />
        </g>
      )

    case 'A-9': // Bifurcação em Y
      return renderWarningDiamond(
        <g fill="none" stroke="#111827" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="50" y1="74" x2="50" y2="50" />
          <line x1="50" y1="50" x2="34" y2="33" />
          <line x1="50" y1="50" x2="66" y2="33" />
        </g>
      )

    case 'A-18': // Saliência ou Lombada
      return renderWarningDiamond(
        <g fill="#111827">
          <path d="M22 60 H35 Q50 38 65 60 H78 V65 H22 Z" />
        </g>
      )

    case 'A-20a': // Declive Acentuado
      return renderWarningDiamond(
        <g>
          <polygon points="24,38 76,66 24,66" fill="#111827" />
          <g transform="translate(52,44) rotate(28)">
            <rect x="-12" y="-7" width="24" height="9" rx="2" fill="#111827" />
            <circle cx="-7" cy="3" r="3" fill="#111827" />
            <circle cx="7" cy="3" r="3" fill="#111827" />
          </g>
        </g>
      )

    case 'A-28': // Pista Escorregadia
      return renderWarningDiamond(
        <g>
          {/* Carrinho */}
          <rect x="38" y="28" width="24" height="14" rx="3" fill="#111827" />
          <rect x="42" y="31" width="16" height="5" rx="1" fill="#facc15" />
          {/* Marcas de derrapagem */}
          <path d="M40 46 C34 54, 48 60, 38 70" fill="none" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
          <path d="M60 46 C54 54, 68 60, 58 70" fill="none" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
        </g>
      )

    case 'A-33a': // Área Escolar
      return renderWarningDiamond(
        <g fill="#111827">
          {/* Adulto */}
          <circle cx="42" cy="35" r="4.5" />
          <path d="M38 41 H46 L48 56 H45 V69 H41 V56 H38 V69 H35 V44 Z" />
          {/* Criança */}
          <circle cx="59" cy="43" r="3.8" />
          <path d="M55 48 H63 L64 59 H62 V69 H59 V59 H57 V69 H54 V50 Z" />
          {/* Mãos dadas */}
          <line x1="46" y1="47" x2="55" y2="51" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
        </g>
      )

    case 'A-35': // Animais na Pista
      return renderWarningDiamond(
        <g fill="#111827">
          {/* Silhueta simplificada de animal (gado) */}
          <ellipse cx="50" cy="52" rx="16" ry="9" />
          <circle cx="34" cy="44" r="5" />
          <rect x="36" y="57" width="4" height="13" rx="1" />
          <rect x="44" y="57" width="4" height="13" rx="1" />
          <rect x="55" y="57" width="4" height="13" rx="1" />
          <rect x="61" y="57" width="4" height="13" rx="1" />
          <path d="M30 40 L26 36 M36 39 L37 35" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )

    default:
      return renderWarningDiamond(
        <text x="50" y="56" textAnchor="middle" fill="#111827" fontWeight="800" fontSize="18">
          {code}
        </text>
      )
  }
}
