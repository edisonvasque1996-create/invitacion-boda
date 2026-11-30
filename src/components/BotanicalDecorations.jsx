/**
 * Ilustraciones botánicas minimalistas (cartuchos blancos con follaje verde salvia)
 * y bocetos line-art de traje y vestido para el código de vestimenta.
 */

export function CallaLilyEdge({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Follaje en verde salvia suave (#7A8F6B) */}
      <path
        d="M12 206C20 165 24 128 18 78"
        stroke="#7A8F6B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M18 175C42 156 58 134 62 110C40 120 24 142 18 175Z"
        fill="#7A8F6B"
        fillOpacity="0.22"
        stroke="#7A8F6B"
        strokeWidth="1.2"
      />
      <path
        d="M14 132C34 112 46 86 44 62C28 78 16 102 14 132Z"
        fill="#7A8F6B"
        fillOpacity="0.18"
        stroke="#7A8F6B"
        strokeWidth="1.2"
      />
      <path
        d="M16 196C40 186 58 176 72 162"
        stroke="#7A8F6B"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Cartucho blanco superior */}
      <g transform="translate(18 14)">
        <path
          d="M28 58C14 54 6 38 14 20C20 7 34 2 44 10C53 18 52 38 42 50C38 55 33 58 28 58Z"
          fill="#FFFFFF"
          stroke="#5B7DB1"
          strokeWidth="1.1"
        />
        <path
          d="M26 48C22 36 26 24 34 16"
          stroke="#7A8F6B"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M34 16L36 12"
          stroke="#4A6B9C"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Cartucho blanco medio */}
      <g transform="translate(38 72) rotate(16)">
        <path
          d="M22 50C10 46 4 32 10 18C16 6 28 2 36 9C44 16 42 32 34 42C30 47 26 50 22 50Z"
          fill="#FFFFFF"
          stroke="#5B7DB1"
          strokeWidth="1.1"
        />
        <path
          d="M20 42C18 32 20 22 27 14"
          stroke="#7A8F6B"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Brote pequeño inferior */}
      <g transform="translate(26 142) rotate(28)">
        <path
          d="M16 34C8 31 5 22 9 12C13 4 21 2 26 7C31 12 30 22 24 29C21 32 18 34 16 34Z"
          fill="#FFFFFF"
          stroke="#5B7DB1"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}

export function CallaLilyCluster({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 76"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Tallos y hojas en salvia */}
      <path
        d="M34 56C66 44 100 42 110 44C120 42 154 44 186 56"
        stroke="#7A8F6B"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M68 48C54 34 40 30 24 34C38 44 52 50 68 48Z"
        fill="#7A8F6B"
        fillOpacity="0.2"
        stroke="#7A8F6B"
        strokeWidth="1.1"
      />
      <path
        d="M152 48C166 34 180 30 196 34C182 44 168 50 152 48Z"
        fill="#7A8F6B"
        fillOpacity="0.2"
        stroke="#7A8F6B"
        strokeWidth="1.1"
      />

      {/* Cartucho izquierdo */}
      <g transform="translate(70 10) rotate(-18)">
        <path
          d="M18 42C8 39 4 27 8 15C12 5 22 1 30 7C37 13 36 27 29 36C25 40 21 42 18 42Z"
          fill="#FFFFFF"
          stroke="#5B7DB1"
          strokeWidth="1.1"
        />
        <path
          d="M17 34C15 26 17 18 23 11"
          stroke="#7A8F6B"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>

      {/* Cartucho central */}
      <g transform="translate(94 4)">
        <path
          d="M18 44C7 40 3 28 8 15C13 4 24 1 31 7C39 14 37 29 30 38C26 42 22 44 18 44Z"
          fill="#FFFFFF"
          stroke="#5B7DB1"
          strokeWidth="1.1"
        />
        <path
          d="M17 36C15 27 18 18 24 11"
          stroke="#7A8F6B"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Cartucho derecho */}
      <g transform="translate(116 14) rotate(20)">
        <path
          d="M16 38C7 35 3 24 7 13C11 4 20 1 27 6C33 11 32 24 26 32C22 36 19 38 16 38Z"
          fill="#FFFFFF"
          stroke="#5B7DB1"
          strokeWidth="1.1"
        />
        <path
          d="M15 31C14 23 16 16 21 10"
          stroke="#7A8F6B"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function AttireLineArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 84"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Boceto minimalista de traje (izquierda) */}
      <g stroke="#23354D" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 16L30 22L24 44L32 46L34 32V70H47V46H49V70H62V32L64 46L72 44L66 22L56 16" />
        <path d="M40 16L48 31L56 16" />
        <path d="M43 16L48 21L53 16" stroke="#4A6B9C" />
        <path d="M48 22V31" stroke="#4A6B9C" />
        <circle cx="48" cy="37" r="1" fill="#23354D" />
        <circle cx="48" cy="42" r="1" fill="#23354D" />
      </g>

      {/* Separador botánico sutil central */}
      <path
        d="M90 22V62"
        stroke="#5B7DB1"
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />

      {/* Boceto minimalista de vestido largo (derecha) */}
      <g stroke="#23354D" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <path d="M123 16L121 26L124 33L112 69C124 72 138 72 150 69L138 33L141 26L139 16" />
        <path d="M121 20C127 25 135 25 141 20" stroke="#4A6B9C" />
        <path d="M124 33H138" stroke="#4A6B9C" />
        <path d="M128 38L124 66" strokeOpacity="0.4" />
        <path d="M134 38L138 66" strokeOpacity="0.4" />
      </g>
    </svg>
  );
}
