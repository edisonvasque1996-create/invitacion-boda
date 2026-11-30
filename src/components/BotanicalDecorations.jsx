/**
 * Ilustraciones botánicas en estilo acuarela (rosas blanco perla, cartuchos blancos,
 * eucalipto en verde salvia y detalles en azul empolvado) + bocetos line-art.
 */

export function WatercolorRoseCluster({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="roseOuter" cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#F4F6F9" />
          <stop offset="100%" stopColor="#DDE4EE" />
        </radialGradient>
        <radialGradient id="roseCenter" cx="45%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#E6DCCF" />
          <stop offset="60%" stopColor="#F5EFE6" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </radialGradient>
        <linearGradient id="eucLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9DB290" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#697F5C" stopOpacity="0.68" />
        </linearGradient>
        <linearGradient id="blueLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8AA3C7" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#4E6E9E" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      {/* Ramas suaves de eucalipto salvia y azul empolvado */}
      <path
        d="M12 18C68 58 128 96 196 118"
        stroke="#7A8F6B"
        strokeOpacity="0.55"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M22 36C48 92 70 148 78 214"
        stroke="#7A8F6B"
        strokeOpacity="0.5"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M42 20C98 34 156 44 218 38"
        stroke="#4E6E9E"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Hojas de eucalipto redondeadas */}
      <ellipse cx="145" cy="88" rx="18" ry="10" transform="rotate(-18 145 88)" fill="url(#eucLeaf)" />
      <ellipse cx="176" cy="105" rx="16" ry="9" transform="rotate(14 176 105)" fill="url(#eucLeaf)" />
      <ellipse cx="204" cy="116" rx="13" ry="7.5" transform="rotate(8 204 116)" fill="url(#eucLeaf)" />
      <ellipse cx="164" cy="40" rx="15" ry="8.5" transform="rotate(-10 164 40)" fill="url(#blueLeaf)" />
      <ellipse cx="198" cy="39" rx="12" ry="7" transform="rotate(12 198 39)" fill="url(#blueLeaf)" />
      <ellipse cx="52" cy="156" rx="15" ry="9" transform="rotate(42 52 156)" fill="url(#eucLeaf)" />
      <ellipse cx="70" cy="184" rx="14" ry="8" transform="rotate(64 70 184)" fill="url(#eucLeaf)" />
      <ellipse cx="42" cy="188" rx="12" ry="7.5" transform="rotate(24 42 188)" fill="url(#blueLeaf)" />
      <ellipse cx="110" cy="134" rx="17" ry="10" transform="rotate(28 110 134)" fill="url(#eucLeaf)" />

      {/* Pequeños capullos azul empolvado / perla */}
      <circle cx="192" cy="70" r="5" fill="#FFFFFF" stroke="#4E6E9E" strokeOpacity="0.4" strokeWidth="0.9" />
      <circle cx="206" cy="78" r="3.5" fill="#DCE5F2" />
      <circle cx="122" cy="166" r="4.5" fill="#FFFFFF" stroke="#4E6E9E" strokeOpacity="0.35" strokeWidth="0.9" />
      <circle cx="96" cy="196" r="3.5" fill="#DCE5F2" />

      {/* Rosa grande principal (superior izquierda) */}
      <g transform="translate(18 14)">
        <circle cx="54" cy="54" r="42" fill="url(#roseOuter)" stroke="#3D5A85" strokeOpacity="0.18" strokeWidth="0.9" />
        <path
          d="M20 52C20 30 38 16 58 20C78 24 90 42 84 62C78 82 56 92 38 84C24 78 20 64 20 52Z"
          fill="url(#roseOuter)"
          stroke="#4E6E9E"
          strokeOpacity="0.22"
          strokeWidth="0.8"
        />
        <path
          d="M30 48C32 32 48 24 62 30C76 36 80 54 70 66C60 78 42 78 34 66"
          fill="url(#roseCenter)"
          stroke="#4E6E9E"
          strokeOpacity="0.25"
          strokeWidth="0.8"
        />
        <path
          d="M42 50C44 41 54 38 61 44C68 50 65 61 56 64C48 66 41 59 42 50Z"
          fill="#EFE7DA"
          stroke="#4E6E9E"
          strokeOpacity="0.28"
          strokeWidth="0.7"
        />
        <path
          d="M49 51C50 47 55 46 58 49C60 52 58 57 54 57"
          stroke="#9E8B70"
          strokeOpacity="0.5"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </g>

      {/* Rosa mediana derecha */}
      <g transform="translate(88 44)">
        <circle cx="34" cy="34" r="28" fill="url(#roseOuter)" stroke="#3D5A85" strokeOpacity="0.18" strokeWidth="0.8" />
        <path
          d="M14 34C15 19 29 12 42 16C54 20 59 35 52 46C45 56 29 58 19 48"
          fill="url(#roseCenter)"
          stroke="#4E6E9E"
          strokeOpacity="0.22"
          strokeWidth="0.75"
        />
        <path
          d="M25 34C27 27 35 25 40 30C45 35 42 43 35 44C29 45 24 40 25 34Z"
          fill="#EFE7DA"
          stroke="#4E6E9E"
          strokeOpacity="0.25"
          strokeWidth="0.7"
        />
      </g>

      {/* Rosa mediana inferior */}
      <g transform="translate(24 94)">
        <circle cx="32" cy="32" r="26" fill="url(#roseOuter)" stroke="#3D5A85" strokeOpacity="0.18" strokeWidth="0.8" />
        <path
          d="M13 31C15 17 28 11 40 15C51 19 55 33 48 44C41 53 26 54 17 44"
          fill="url(#roseCenter)"
          stroke="#4E6E9E"
          strokeOpacity="0.22"
          strokeWidth="0.75"
        />
        <path
          d="M24 31C26 25 33 23 38 28C42 32 39 40 33 41C27 41 23 36 24 31Z"
          fill="#EFE7DA"
          stroke="#4E6E9E"
          strokeOpacity="0.25"
          strokeWidth="0.7"
        />
      </g>

      {/* Brote pequeño */}
      <g transform="translate(128 14) rotate(18)">
        <ellipse cx="14" cy="18" rx="11" ry="15" fill="url(#roseOuter)" stroke="#4E6E9E" strokeOpacity="0.24" strokeWidth="0.8" />
        <path d="M8 22C11 12 17 10 21 20" stroke="#4E6E9E" strokeOpacity="0.25" strokeWidth="0.75" />
      </g>
    </svg>
  );
}

export function BotanicalDividerSprig({ className = '' }) {
  return (
    <svg
      viewBox="0 0 240 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M26 22C68 18 102 22 120 22C138 22 172 18 214 22"
        stroke="#7A8F6B"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <ellipse cx="64" cy="16" rx="11" ry="5" transform="rotate(-16 64 16)" fill="#7A8F6B" fillOpacity="0.26" stroke="#7A8F6B" strokeOpacity="0.45" strokeWidth="0.8" />
      <ellipse cx="86" cy="27" rx="10" ry="4.5" transform="rotate(14 86 27)" fill="#4E6E9E" fillOpacity="0.18" stroke="#4E6E9E" strokeOpacity="0.35" strokeWidth="0.8" />
      <ellipse cx="176" cy="16" rx="11" ry="5" transform="rotate(16 176 16)" fill="#7A8F6B" fillOpacity="0.26" stroke="#7A8F6B" strokeOpacity="0.45" strokeWidth="0.8" />
      <ellipse cx="154" cy="27" rx="10" ry="4.5" transform="rotate(-14 154 27)" fill="#4E6E9E" fillOpacity="0.18" stroke="#4E6E9E" strokeOpacity="0.35" strokeWidth="0.8" />
      <circle cx="120" cy="22" r="10" fill="#FFFFFF" stroke="#4E6E9E" strokeOpacity="0.35" strokeWidth="0.9" />
      <circle cx="120" cy="22" r="5" fill="#F2ECE2" stroke="#4E6E9E" strokeOpacity="0.3" strokeWidth="0.7" />
      <circle cx="104" cy="19" r="4" fill="#FFFFFF" stroke="#4E6E9E" strokeOpacity="0.3" strokeWidth="0.7" />
      <circle cx="136" cy="19" r="4" fill="#FFFFFF" stroke="#4E6E9E" strokeOpacity="0.3" strokeWidth="0.7" />
    </svg>
  );
}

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
      <g stroke="#223349" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M56 14L53 27L57 36L40 88C54 93 74 93 88 88L71 36L75 27L72 14" />
        <path d="M53 20C60 27 68 27 75 20" stroke="#4E6E9E" />
        <path d="M57 36H71" stroke="#4E6E9E" />
        <path d="M61 42L54 86" strokeOpacity="0.45" />
        <path d="M64 42V88" strokeOpacity="0.3" />
        <path d="M67 42L74 86" strokeOpacity="0.45" />
      </g>

      <path
        d="M105 24V82"
        stroke="#4E6E9E"
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />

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
