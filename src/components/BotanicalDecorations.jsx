/**
 * Ramilletes botánicos de cartuchos blancos (calas) con follaje verde salvia
 * e ilustraciones minimalistas tipo boceto a lápiz (line-art) de traje y vestido.
 */

export function CallaLilyBouquet({ className = '' }) {
  return (
    <svg
      viewBox="0 0 150 260"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="callaPetalA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F5F6F8" />
          <stop offset="100%" stopColor="#DCE4EE" />
        </linearGradient>
        <linearGradient id="sageLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8DA37D" />
          <stop offset="100%" stopColor="#657A57" />
        </linearGradient>
      </defs>

      {/* Tallos y hojas en verde salvia (#7A8F6B) */}
      <path
        d="M20 245C28 195 34 146 26 78"
        stroke="#7A8F6B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M26 232C44 188 64 144 82 96"
        stroke="#7A8F6B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M24 218C52 198 84 180 108 158"
        stroke="#7A8F6B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Hojas suaves en salvia */}
      <path
        d="M26 196C58 176 80 150 86 120C58 134 36 160 26 196Z"
        fill="url(#sageLeaf)"
        fillOpacity="0.32"
        stroke="#7A8F6B"
        strokeWidth="1.15"
      />
      <path
        d="M24 148C48 122 64 90 60 60C40 80 26 112 24 148Z"
        fill="url(#sageLeaf)"
        fillOpacity="0.28"
        stroke="#7A8F6B"
        strokeWidth="1.15"
      />
      <path
        d="M34 226C68 214 96 198 118 176C90 184 58 200 34 226Z"
        fill="url(#sageLeaf)"
        fillOpacity="0.26"
        stroke="#7A8F6B"
        strokeWidth="1.1"
      />

      {/* Cala superior principal */}
      <g transform="translate(18 12)">
        <path
          d="M34 74C14 68 4 46 14 22C22 5 42 -1 55 10C68 22 66 48 53 64C47 71 40 75 34 74Z"
          fill="url(#callaPetalA)"
          stroke="#4E6E9E"
          strokeWidth="1.1"
        />
        <path
          d="M32 64C24 48 27 32 39 18"
          stroke="#C8A96B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M17 50C24 62 38 66 50 58"
          stroke="#3D5A85"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </g>

      {/* Cala media inclinada */}
      <g transform="translate(56 76) rotate(22)">
        <path
          d="M28 62C12 57 4 38 12 18C18 4 35 -1 46 8C57 18 55 40 44 53C39 59 33 63 28 62Z"
          fill="url(#callaPetalA)"
          stroke="#4E6E9E"
          strokeWidth="1.1"
        />
        <path
          d="M26 54C20 40 22 26 32 15"
          stroke="#C8A96B"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </g>

      {/* Cala inferior */}
      <g transform="translate(46 150) rotate(36)">
        <path
          d="M22 48C10 44 4 30 10 15C15 4 28 0 37 7C45 14 44 32 35 42C31 46 26 49 22 48Z"
          fill="url(#callaPetalA)"
          stroke="#4E6E9E"
          strokeWidth="1"
        />
        <path
          d="M21 41C16 31 18 20 26 12"
          stroke="#C8A96B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function CallaLilyBaseCluster({ className = '' }) {
  return (
    <svg
      viewBox="0 0 280 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="callaClusterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E1E7F0" />
        </linearGradient>
      </defs>

      {/* Follaje horizontal de base */}
      <path
        d="M36 78C86 60 128 56 140 58C152 56 194 60 244 78"
        stroke="#7A8F6B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M90 66C70 46 46 40 22 48C44 62 66 70 90 66Z"
        fill="#7A8F6B"
        fillOpacity="0.28"
        stroke="#7A8F6B"
        strokeWidth="1.15"
      />
      <path
        d="M190 66C210 46 234 40 258 48C236 62 214 70 190 66Z"
        fill="#7A8F6B"
        fillOpacity="0.28"
        stroke="#7A8F6B"
        strokeWidth="1.15"
      />
      <path
        d="M112 64C102 42 88 28 70 24C82 44 96 58 112 64Z"
        fill="#7A8F6B"
        fillOpacity="0.2"
        stroke="#7A8F6B"
        strokeWidth="1"
      />
      <path
        d="M168 64C178 42 192 28 210 24C198 44 184 58 168 64Z"
        fill="#7A8F6B"
        fillOpacity="0.2"
        stroke="#7A8F6B"
        strokeWidth="1"
      />

      {/* Cartucho izquierdo */}
      <g transform="translate(86 18) rotate(-22)">
        <path
          d="M22 50C9 46 4 32 9 17C14 5 26 0 36 8C45 15 44 33 35 44C30 48 26 51 22 50Z"
          fill="url(#callaClusterGrad)"
          stroke="#4E6E9E"
          strokeWidth="1.1"
        />
        <path
          d="M20 42C16 32 18 22 25 13"
          stroke="#C8A96B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Cartucho central */}
      <g transform="translate(119 8)">
        <path
          d="M23 56C9 51 4 35 10 19C15 5 29 0 39 8C49 17 47 36 38 48C33 53 28 57 23 56Z"
          fill="url(#callaClusterGrad)"
          stroke="#4E6E9E"
          strokeWidth="1.15"
        />
        <path
          d="M21 47C17 35 20 23 28 14"
          stroke="#C8A96B"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Cartucho derecho */}
      <g transform="translate(154 22) rotate(22)">
        <path
          d="M20 46C8 42 3 29 8 15C13 4 24 0 33 7C41 14 40 30 32 40C28 44 24 47 20 46Z"
          fill="url(#callaClusterGrad)"
          stroke="#4E6E9E"
          strokeWidth="1.1"
        />
        <path
          d="M19 39C15 30 17 20 23 12"
          stroke="#C8A96B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function AttireSketchArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 210 104"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Boceto a lápiz de vestido de gala (izquierda) */}
      <g stroke="#223349" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M56 14L53 27L57 36L40 88C54 93 74 93 88 88L71 36L75 27L72 14" />
        <path d="M53 20C60 27 68 27 75 20" stroke="#4E6E9E" />
        <path d="M57 36H71" stroke="#4E6E9E" />
        <path d="M61 42L54 86" strokeOpacity="0.45" />
        <path d="M64 42V88" strokeOpacity="0.3" />
        <path d="M67 42L74 86" strokeOpacity="0.45" />
      </g>

      {/* Divisor vertical fino */}
      <path
        d="M105 24V82"
        stroke="#4E6E9E"
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />

      {/* Boceto a lápiz de traje formal (derecha) */}
      <g stroke="#223349" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M135 16L123 23L116 52L126 55L129 36V88H144V56H148V88H163V36L166 55L176 52L169 23L157 16" />
        <path d="M135 16L146 36L157 16" />
        <path d="M139 16L146 22L153 16" stroke="#4E6E9E" />
        <path d="M146 23V35" stroke="#4E6E9E" />
        <path d="M142 36H150" strokeOpacity="0.4" />
        <circle cx="146" cy="43" r="1.1" fill="#223349" />
        <circle cx="146" cy="50" r="1.1" fill="#223349" />
      </g>
    </svg>
  );
}
