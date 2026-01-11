/** @type {import('tailwindcss').Config} */
const colors = {
  primary: {
    50: '#F7F4F9',
    100: '#EEE9F3',
    200: '#D5C7E0',
    300: '#BCA6CD',
    400: '#8963A8',
    500: '#572082',
    600: '#4E1D75',
    700: '#411862',
    800: '#34134E',
    900: '#270E3A',
    950: '#160622',
    DEFAULT: '#572082'
  }
}

function pxToRem(px) {
  const rem = px / 16
  return `${Number.isInteger(rem) ? rem : Number(rem.toFixed(4))}rem`
}

const spacing = {
  'exd-15': pxToRem(15),
  'exd-22': pxToRem(22),
  'exd-42': pxToRem(42),
  'exd-46': pxToRem(46),
  'exd-60': pxToRem(60),
  'exd-81': pxToRem(81)
}

const height = {
  'exd-40': pxToRem(40),
  'exd-50': pxToRem(50),
  'exd-130': pxToRem(130),
  'exd-150': pxToRem(150),
  'exd-200': pxToRem(200),
  'exd-394': pxToRem(394),
  'exd-400': pxToRem(400)
}

const width = {
  'exd-40': pxToRem(40),
  'exd-50': pxToRem(50),
  'exd-148': pxToRem(148),
  'exd-190': pxToRem(190),
  'exd-300': pxToRem(300),
  'exd-310': pxToRem(310),
  'exd-312': pxToRem(312),
  'exd-394': pxToRem(394),
  'exd-400': pxToRem(400)
}

const fontSize = {
  'exd-9-10_89': [pxToRem(9), { lineHeight: pxToRem(10.89) }],
  'exd-10-13_62': [pxToRem(10), { lineHeight: pxToRem(13.62) }],
  'exd-10-14': [pxToRem(10), { lineHeight: pxToRem(14) }],
  'exd-10-20': [pxToRem(10), { lineHeight: pxToRem(20) }],
  'exd-12-18': [pxToRem(12), { lineHeight: pxToRem(18) }],
  'exd-12-20': [pxToRem(12), { lineHeight: pxToRem(20) }],
  'exd-12-24': [pxToRem(12), { lineHeight: pxToRem(24) }],
  'exd-12_5-20': [pxToRem(12.5), { lineHeight: pxToRem(20) }],
  'exd-13_5-20': [pxToRem(13.5), { lineHeight: pxToRem(20) }],
  'exd-14-16': [pxToRem(14), { lineHeight: pxToRem(16) }],
  'exd-14-22': [pxToRem(14), { lineHeight: pxToRem(22) }],
  'exd-14-24': [pxToRem(14), { lineHeight: pxToRem(24) }],
  'exd-15-30': [pxToRem(15), { lineHeight: pxToRem(30) }],
  'exd-16-24': [pxToRem(16), { lineHeight: pxToRem(24) }],
  'exd-17-24': [pxToRem(17), { lineHeight: pxToRem(24) }],
  'exd-18-24': [pxToRem(18), { lineHeight: pxToRem(24) }],
  'exd-18-24_52': [pxToRem(18), { lineHeight: pxToRem(24.52) }],
  'exd-22-38': [pxToRem(22), { lineHeight: pxToRem(38) }],
  'exd-28-56': [pxToRem(28), { lineHeight: pxToRem(56) }],
  'exd-56-112': [pxToRem(56), { lineHeight: pxToRem(112) }],
  'exd-60-81_72': [pxToRem(60), { lineHeight: pxToRem(81.72) }]
}

export default {
  safelist: [
    {
      pattern:
        /^(bg|text|border|ring)-primary(?:-(50|100|200|300|400|500|600|700|800|900|950))?$/
    },
    {
      pattern:
        /^(p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|space-x|space-y)-exd-(15|22|42|46|60|81)$/
    },
    {
      pattern: /^h-exd-(40|50|130|150|200|394|400)$/
    },
    {
      pattern: /^w-exd-(40|50|148|190|300|310|312|394|400)$/
    },
    {
      pattern:
        /^text-exd-(9-10_89|10-13_62|10-14|10-20|12-18|12-20|12-24|12_5-20|13_5-20|14-16|14-22|14-24|15-30|16-24|17-24|18-24|18-24_52|22-38|28-56|56-112|60-81_72)$/
    }
  ],
  theme: {
    extend: {
      colors,
      spacing,
      height,
      width,
      fontSize
    }
  },
  plugins: []
}
