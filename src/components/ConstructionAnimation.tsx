import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Check } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Данные этапов                                                      */
/* ------------------------------------------------------------------ */

interface Task {
  at: number; // с какой доли этапа (0..1) эта работа активна
  text: string;
}

interface Stage {
  id: number;
  number: string;
  title: string;
  description: string;
  label: string;
  tasks: Task[];
}

const stages: Stage[] = [
  {
    id: 0,
    number: 'ЭТАП 01',
    title: 'Участок',
    description: 'Каждый великий дом начинается с точной разметки.',
    label: 'Участок и разметка',
    tasks: [
      { at: 0, text: 'Установка осевых колышков' },
      { at: 0.3, text: 'Геодезическая разметка осей дома' },
      { at: 0.55, text: 'Подготовка площадки, въезд техники' },
    ],
  },
  {
    id: 1,
    number: 'ЭТАП 02',
    title: 'Фундамент',
    description: 'Прочная основа для всего, что последует.',
    label: 'Котлован и фундамент',
    tasks: [
      { at: 0, text: 'Экскаватор: выемка грунта под фундамент' },
      { at: 0.35, text: 'Щебёночная подготовка и армирование' },
      { at: 0.55, text: 'Бетономиксер: заливка фундаментной плиты' },
    ],
  },
  {
    id: 2,
    number: 'ЭТАП 03',
    title: 'Несущие стены',
    description: 'Точность обретает форму — стены растут снизу вверх.',
    label: 'Стены и перекрытия',
    tasks: [
      { at: 0, text: 'Башенный кран, устройство лесов' },
      { at: 0.08, text: 'Кладка несущих стен первого этажа' },
      { at: 0.35, text: 'Монтаж межэтажного перекрытия' },
      { at: 0.5, text: 'Возведение стен верхнего уровня' },
    ],
  },
  {
    id: 3,
    number: 'ЭТАП 04',
    title: 'Кровля и окна',
    description: 'Здание закрывается от погоды и становится домом.',
    label: 'Кровля и остекление',
    tasks: [
      { at: 0, text: 'Монтаж плит кровельного перекрытия' },
      { at: 0.3, text: 'Гидроизоляция кровли' },
      { at: 0.5, text: 'Установка окон и панорамного остекления' },
    ],
  },
  {
    id: 4,
    number: 'ЭТАП 05',
    title: 'Фасад',
    description: 'Характер дома определяется материалами.',
    label: 'Фасадные работы',
    tasks: [
      { at: 0, text: 'Штукатурка фасада сверху вниз' },
      { at: 0.35, text: 'Облицовка цоколя натуральным камнем' },
      { at: 0.58, text: 'Монтаж деревянных фасадных панелей' },
      { at: 0.82, text: 'Демонтаж лесов, входная дверь' },
    ],
  },
  {
    id: 5,
    number: 'ЭТАП 06',
    title: 'Внутренняя отделка',
    description: 'Ваше пространство, завершённое по-вашему.',
    label: 'Отделка и инженерия',
    tasks: [
      { at: 0, text: 'Электрика и инженерные сети' },
      { at: 0.25, text: 'Покраска стен и укладка полов' },
      { at: 0.55, text: 'Установка освещения' },
      { at: 0.65, text: 'Меблировка (пакет «под ключ»)' },
    ],
  },
  {
    id: 6,
    number: 'ЭТАП 07',
    title: 'Готовая вилла',
    description: 'Готова к жизни, которую вы представляли.',
    label: 'Благоустройство и сдача',
    tasks: [
      { at: 0, text: 'Благоустройство территории' },
      { at: 0.4, text: 'Озеленение и терраса' },
      { at: 0.7, text: 'Наружное освещение, сдача объекта' },
    ],
  },
];

const N = stages.length;

/* ------------------------------------------------------------------ */
/*  Помощники                                                          */
/* ------------------------------------------------------------------ */

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const hexToRgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mixHex = (a: string, b: string, t: number) => {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};

// Детерминированный «рандом» для кладки камня
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// Камень: 5 рядов по ширине левого объёма (x 180..380)
const stoneRows: { x: number; w: number; tone: number }[][] = Array.from({ length: 5 }, (_, r) => {
  const row: { x: number; w: number; tone: number }[] = [];
  let x = 180 + (r % 2 ? -14 : 0);
  let i = 0;
  while (x < 380) {
    const w = 22 + Math.floor(rnd(r * 17 + i) * 22);
    row.push({ x: Math.max(180, x), w: Math.min(380, x + w) - Math.max(180, x), tone: rnd(r * 31 + i * 7) });
    x += w;
    i++;
  }
  return row;
});

/* ------------------------------------------------------------------ */
/*  Мелкие SVG-элементы                                                */
/* ------------------------------------------------------------------ */

// Рабочий в каске. (x, y) — точка, где он стоит.
const Worker = ({ x, y, vest = '#D9822B', opacity = 1 }: { x: number; y: number; vest?: string; opacity?: number }) => (
  <g transform={`translate(${x} ${y})`} opacity={opacity}>
    <rect x={-2.8} y={-9} width={2.3} height={9} fill="#3b3f46" />
    <rect x={0.5} y={-9} width={2.3} height={9} fill="#3b3f46" />
    <rect x={-3.6} y={-19} width={7.2} height={10.5} rx={1} fill={vest} />
    <rect x={-1.2} y={-19} width={2.4} height={10.5} fill="rgba(255,255,255,0.55)" />
    <circle cx={0} cy={-22.5} r={3} fill="#d9b48f" />
    <path d="M-3.8 -23 a3.8 3.8 0 0 1 7.6 0z" fill="#F2C230" />
    <rect x={-4.4} y={-23.2} width={8.8} height={1.2} fill="#d9a920" />
  </g>
);

interface Win {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  at: number; // когда ставится стекло (доля этапа 4)
  kind: 'living' | 'dining' | 'plant' | 'bath' | 'bed';
}

const wins: Win[] = [
  { id: 'l1', x: 200, y: 258, w: 60, h: 46, at: 0.5, kind: 'dining' },
  { id: 'l2', x: 275, y: 258, w: 60, h: 46, at: 0.58, kind: 'plant' },
  { id: 'pano', x: 400, y: 196, w: 180, h: 100, at: 0.66, kind: 'living' },
  { id: 'b1', x: 405, y: 310, w: 70, h: 38, at: 0.78, kind: 'bath' },
  { id: 'b2', x: 490, y: 310, w: 70, h: 38, at: 0.86, kind: 'bed' },
];

// Интерьер внутри окна: провода → покраска → пол → свет → мебель
const Interior = ({ win, s5 }: { win: Win; s5: number }) => {
  const { x, y, w, h, kind } = win;
  const floorY = y + h - 5;
  const cx = x + w / 2;
  const wireIn = seg(s5, 0.02, 0.16);
  const paint = ease(seg(s5, 0.25, 0.5));
  const floorT = seg(s5, 0.4, 0.52);
  const light = seg(s5, 0.55, 0.8);
  const fur = (a: number) => ease(seg(s5, a, a + 0.12));
  const slide = (f: number) => `translate(${(1 - f) * 40} 0)`;

  return (
    <g clipPath={`url(#wc-${win.id})`}>
      {/* голые стены */}
      <rect x={x} y={y} width={w} height={h} fill={mixHex('#23241f', '#807d76', seg(s5, 0, 0.08))} />
      {/* проводка и трубы */}
      <g opacity={s5 > 0 ? 1 : 0}>
        <line x1={x} y1={y + h * 0.28} x2={x + w * wireIn} y2={y + h * 0.28} stroke="#D9822B" strokeWidth={1.6} />
        <line x1={x} y1={y + h * 0.46} x2={x + w * wireIn} y2={y + h * 0.46} stroke="#4A7FA8" strokeWidth={1.6} />
        <line x1={x + w * 0.2} y1={y} x2={x + w * 0.2} y2={y + h * wireIn} stroke="#9a9a9a" strokeWidth={1.2} strokeDasharray="3 2" />
        <rect x={x + w * 0.62} y={y + h * 0.3} width={6} height={5} fill="#d8d4cc" opacity={wireIn} />
      </g>
      {/* покраска валиком слева направо */}
      <rect x={x} y={y} width={w * paint} height={h} fill="#EFE8DA" />
      {paint > 0 && paint < 1 && (
        <rect x={x + w * paint - 2} y={y} width={3} height={h} fill="#d9cfb9" opacity={0.8} />
      )}
      {/* пол */}
      <rect x={x} y={floorY} width={w} height={5} fill="#B88B5B" opacity={floorT} />
      <rect x={x} y={floorY} width={w} height={1} fill="#d2ac7c" opacity={floorT} />
      {/* мебель */}
      {kind === 'living' && (
        <>
          <g transform={slide(fur(0.6))} opacity={fur(0.6)}>
            <rect x={x + 14} y={floorY - 32} width={70} height={14} rx={3} fill="#5a634e" />
            <rect x={x + 12} y={floorY - 20} width={74} height={20} rx={3} fill="#666F59" />
            <rect x={x + 18} y={floorY - 18} width={30} height={9} rx={2} fill="#7d876f" />
            <rect x={x + 50} y={floorY - 18} width={30} height={9} rx={2} fill="#7d876f" />
          </g>
          <g transform={slide(fur(0.68))} opacity={fur(0.68)}>
            <rect x={x + 98} y={floorY - 12} width={36} height={3} fill="#6b4f35" />
            <rect x={x + 101} y={floorY - 9} width={2} height={9} fill="#6b4f35" />
            <rect x={x + 129} y={floorY - 9} width={2} height={9} fill="#6b4f35" />
          </g>
          <g transform={slide(fur(0.74))} opacity={fur(0.74)}>
            <line x1={x + 160} y1={floorY} x2={x + 160} y2={y + 46} stroke="#A68B65" strokeWidth={1.5} />
            <polygon points={`${x + 152},${y + 46} ${x + 168},${y + 46} ${x + 164},${y + 36} ${x + 156},${y + 36}`} fill="#F3E3C0" />
          </g>
          <g opacity={fur(0.8)}>
            <rect x={x + 60} y={y + 18} width={44} height={30} fill="#D8D0BE" stroke="#A68B65" strokeWidth={1.5} />
            <path d={`M${x + 62} ${y + 46} L${x + 78} ${y + 30} L${x + 88} ${y + 40} L${x + 96} ${y + 33} L${x + 102} ${y + 46}Z`} fill="#666F59" opacity={0.8} />
          </g>
        </>
      )}
      {kind === 'dining' && (
        <g transform={slide(fur(0.62))} opacity={fur(0.62)}>
          <rect x={x + 10} y={floorY - 16} width={40} height={3} fill="#6b4f35" />
          <rect x={x + 13} y={floorY - 13} width={2} height={13} fill="#6b4f35" />
          <rect x={x + 45} y={floorY - 13} width={2} height={13} fill="#6b4f35" />
          <rect x={x + 3} y={floorY - 12} width={5} height={12} fill="#A68B65" />
          <rect x={x + 52} y={floorY - 12} width={5} height={12} fill="#A68B65" />
        </g>
      )}
      {kind === 'plant' && (
        <g opacity={fur(0.66)} transform={`translate(${cx} ${floorY}) scale(${0.4 + 0.6 * fur(0.66)})`}>
          <rect x={-6} y={-9} width={12} height={9} fill="#8B6A4A" />
          <ellipse cx={-5} cy={-17} rx={4} ry={9} fill="#5E7040" transform="rotate(-25 -5 -17)" />
          <ellipse cx={5} cy={-17} rx={4} ry={9} fill="#6B7D50" transform="rotate(25 5 -17)" />
          <ellipse cx={0} cy={-21} rx={4} ry={10} fill="#7A8B5A" />
        </g>
      )}
      {kind === 'bath' && (
        <g transform={slide(fur(0.7))} opacity={fur(0.7)}>
          <rect x={x + 8} y={floorY - 12} width={42} height={11} rx={5} fill="#F2EFE8" stroke="#cfcac0" strokeWidth={0.8} />
          <rect x={x + 54} y={y + 7} width={12} height={18} fill="#cfe0e6" stroke="#A68B65" strokeWidth={1} />
        </g>
      )}
      {kind === 'bed' && (
        <g transform={slide(fur(0.72))} opacity={fur(0.72)}>
          <rect x={x + 6} y={floorY - 18} width={3} height={18} fill="#6b4f35" />
          <rect x={x + 8} y={floorY - 10} width={52} height={9} fill="#d9d2c3" />
          <rect x={x + 10} y={floorY - 14} width={15} height={5} rx={2} fill="#ffffff" />
        </g>
      )}
      {/* подвесной светильник + тёплое свечение */}
      <line x1={cx} y1={y} x2={cx} y2={y + h * 0.26} stroke="#9a968e" strokeWidth={0.8} opacity={light} />
      <circle cx={cx} cy={y + h * 0.28} r={2.6} fill="#FFE9B8" opacity={light} />
      <circle cx={cx} cy={y + h * 0.3} r={w * 0.55} fill="url(#lightGlow)" opacity={light * 0.9} />
      <rect x={x} y={y} width={w} height={h} fill="#FFD99A" opacity={light * 0.16} />
    </g>
  );
};

/* ------------------------------------------------------------------ */
/*  Сцена: целиком функция прогресса скролла p (0..1)                  */
/* ------------------------------------------------------------------ */

const VillaScene = ({ p }: { p: number }) => {
  const pN = p * N;
  const S = (i: number) => clamp01(pN - i);
  const s0 = S(0);
  const s1 = S(1);
  const s2 = S(2);
  const s3 = S(3);
  const s4 = S(4);
  const s5 = S(5);
  const s6 = S(6);

  /* ---- небо и солнце ---- */
  const skyTop = p < 0.6 ? mixHex('#D3D8D6', '#B7CEDD', p / 0.6) : mixHex('#B7CEDD', '#E7C79F', (p - 0.6) / 0.4);
  const skyBot = p < 0.6 ? mixHex('#EFEBE0', '#E3ECEF', p / 0.6) : mixHex('#E3ECEF', '#F6E1C2', (p - 0.6) / 0.4);
  const sunX = 70 + 660 * p;
  const sunY = 250 - 150 * Math.sin(Math.PI * p * 0.92);
  const sunColor = mixHex('#FFF3D6', '#FFAE5E', seg(p, 0.55, 1));

  /* ---- грунт ---- */
  const grass = mixHex('#A39468', '#7A8B5A', ease(seg(pN, 5.6, 6.5)));

  /* ---- 1. котлован / фундамент ---- */
  const dig = seg(s1, 0, 0.35);
  const rebar = seg(s1, 0.35, 0.55);
  const pour = seg(s1, 0.55, 0.95);
  const pitDepth = 34 * ease(dig);
  const concreteH = 42 * pour;
  const moundH = 26 * ease(dig);

  // Экскаватор
  const exEnter = ease(seg(pN, 0.5, 1.0));
  const exExit = ease(seg(pN, 1.45, 1.75));
  const exX = lerp(-170, 60, exEnter) - 230 * exExit;
  const digAmp = pN > 1 ? 1 - seg(s1, 0.3, 0.38) : 0;
  const u = Math.sin(s1 * Math.PI * 14) * digAmp;
  const boomA = 15 + 6 * u;
  const stickA = 14 + 8 * u;

  // Бетономиксер
  const truckX = lerp(920, 604, ease(seg(pN, 1.5, 1.72))) + 320 * ease(seg(pN, 2.0, 2.28));
  const drumShift = (p * 3200) % 22;

  /* ---- 2. стены ---- */
  const h2 = seg(s2, 0, 0.9);
  const wallY = 362 - 190 * h2;
  const slabT = seg(s2, 0.32, 0.42);
  const rebarTops = [
    { x: 183, limit: 236 },
    { x: 380, limit: 176 },
    { x: 617, limit: 176 },
  ];

  /* ---- леса ---- */
  const scaffOp = seg(s2, 0.04, 0.16) * (1 - seg(pN, 4.8, 5.15));
  const topLeft = Math.max(wallY - 30, 202);
  const topRight = Math.max(wallY - 30, 142);
  const poles = [160, 240, 320, 400, 480, 560, 640];
  const levels = [322, 282, 242, 202, 162];

  /* ---- 3. кровля ---- */
  const roofR = ease(seg(s3, 0, 0.28));
  const roofL = ease(seg(s3, 0.2, 0.42));
  const membrane = seg(s3, 0.3, 0.5);
  const roofColor = mixHex('#9c978c', '#3b3a38', membrane);
  const hvac = seg(s3, 0.45, 0.55);

  /* ---- 4. фасад ---- */
  const rt = seg(s4, 0, 0.4); // штукатурка сверху вниз
  const renderEdge = 172 + 190 * rt;
  const woodT = seg(s4, 0.58, 0.8);
  const doorT = seg(s4, 0.84, 0.98);
  const terraceT = seg(s4, 0.7, 0.95);

  /* ---- 5. кран ---- */
  const craneOp = seg(pN, 2.0, 2.05) * (1 - seg(pN, 3.75, 4.05));
  const cr = ease(seg(pN, 2.0, 2.35));
  const towerTop = 370 - 308 * cr;
  const jib = ease(seg(pN, 2.3, 2.5));
  const jibTip = 660 - 340 * jib;
  const trolleyX = 400 + 210 * (0.5 + 0.5 * Math.sin(pN * 8));
  const hookY = 130 + 130 * (0.5 + 0.5 * Math.sin(pN * 6 + 1.2));
  let tower = `M654 370`;
  for (let y = 370, k = 0; y > towerTop + 1; y -= 16, k++) {
    tower += ` L${k % 2 ? 654 : 666} ${Math.max(towerTop, y - 16)}`;
  }

  /* ---- 6. благоустройство ---- */
  const tree1 = ease(seg(s6, 0, 0.5));
  const tree2 = ease(seg(s6, 0.2, 0.7));
  const bushes = [
    { x: 150, t: seg(s6, 0.15, 0.4), r: 26 },
    { x: 395, t: seg(s6, 0.25, 0.5), r: 20 },
    { x: 650, t: seg(s6, 0.3, 0.55), r: 24 },
    { x: 712, t: seg(s6, 0.35, 0.6), r: 16 },
  ];
  const lampT = seg(s6, 0.65, 0.9);

  const surveyOp = 1 - seg(pN, 0.9, 1.1);
  const wob = (k: number) => Math.sin(pN * 40 + k) * 0.7;

  return (
    <svg
      viewBox="0 0 800 520"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <linearGradient id="soilGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8B7355" />
          <stop offset="100%" stopColor="#5b4a37" />
        </linearGradient>
        <linearGradient id="concreteGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CFCCC3" />
          <stop offset="100%" stopColor="#ABA89F" />
        </linearGradient>
        <linearGradient id="wallGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#EDE9E1" />
          <stop offset="100%" stopColor="#DAD6CE" />
        </linearGradient>
        <linearGradient id="woodGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9A6F3C" />
          <stop offset="100%" stopColor="#7E5829" />
        </linearGradient>
        <linearGradient id="stoneGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9A9590" />
          <stop offset="100%" stopColor="#7A7570" />
        </linearGradient>
        <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#CFE3EE" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#8FB4CB" stopOpacity="0.65" />
        </linearGradient>
        <radialGradient id="lightGlow">
          <stop offset="0%" stopColor="#FFE2A8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFE2A8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sunGlow">
          <stop offset="0%" stopColor={sunColor} stopOpacity="0.9" />
          <stop offset="100%" stopColor={sunColor} stopOpacity="0" />
        </radialGradient>
        <pattern id="blocks" width="24" height="12" patternUnits="userSpaceOnUse">
          <rect width="24" height="12" fill="#B8B4AA" />
          <path d="M0 6H24M0 12H24M12 0V6M0 6V12M24 6V12" stroke="#9A968C" strokeWidth="0.8" fill="none" />
        </pattern>
        <clipPath id="wallClip">
          <rect x="0" y={wallY} width="800" height={Math.max(0, 362 - wallY)} />
        </clipPath>
        <clipPath id="renderClip">
          <rect x="0" y="170" width="800" height={Math.max(0, renderEdge - 170)} />
        </clipPath>
        <clipPath id="woodClip">
          <rect x="560" y="176" width="70" height={186 * woodT} />
        </clipPath>
        <clipPath id="drumClip">
          <path d="M4 336 Q4 306 40 302 L96 312 L100 346 L8 352 Z" />
        </clipPath>
        {wins.map((w) => (
          <clipPath id={`wc-${w.id}`} key={w.id}>
            <rect x={w.x} y={w.y} width={w.w} height={w.h} />
          </clipPath>
        ))}
      </defs>

      {/* ===== НЕБО ===== */}
      <rect x="0" y="0" width="800" height="380" fill="url(#skyGrad)" />
      <circle cx={sunX} cy={sunY} r="70" fill="url(#sunGlow)" />
      <circle cx={sunX} cy={sunY} r="16" fill={sunColor} />
      <g opacity="0.6" fill="#ffffff">
        <ellipse cx={120 + p * 70} cy="75" rx="46" ry="11" />
        <ellipse cx={150 + p * 70} cy="68" rx="28" ry="9" />
        <ellipse cx={540 - p * 50} cy="110" rx="52" ry="12" />
        <ellipse cx={510 - p * 50} cy="104" rx="30" ry="9" />
      </g>
      <ellipse cx="680" cy="318" rx="95" ry="50" fill="#9BA88A" opacity="0.45" />
      <ellipse cx="742" cy="312" rx="66" ry="40" fill="#8A9779" opacity="0.4" />
      <ellipse cx="110" cy="326" rx="80" ry="45" fill="#9BA88A" opacity="0.4" />

      {/* ===== ГРУНТ (разрез) ===== */}
      <rect x="0" y="370" width="800" height="150" fill="url(#soilGrad)" />
      <path d="M0 410 Q200 402 400 412 T800 408" stroke="#7a654b" strokeWidth="1" fill="none" opacity="0.5" />
      <path d="M0 450 Q220 444 420 454 T800 448" stroke="#4c3d2d" strokeWidth="1" fill="none" opacity="0.5" />
      <ellipse cx="90" cy="440" rx="9" ry="5" fill="#6e5d49" />
      <ellipse cx="710" cy="470" rx="11" ry="6" fill="#6e5d49" />
      <ellipse cx="320" cy="490" rx="8" ry="4" fill="#7a6a55" />
      <rect x="0" y="370" width="800" height="8" fill={grass} />
      <rect x="0" y="370" width="800" height="2.5" fill="rgba(255,255,255,0.18)" />
      {/* отвал грунта */}
      <path
        d={`M690 370 Q735 ${370 - moundH * 1.1} 790 370 Z`}
        fill={mixHex('#8B7355', '#7A8B5A', ease(seg(pN, 5.6, 6.5)))}
      />

      {/* ===== КОТЛОВАН И ФУНДАМЕНТ ===== */}
      <rect x="180" y="370" width="440" height={pitDepth} fill="#4A3B2C" />
      <rect x="180" y="370" width="3" height={pitDepth} fill="#33281d" />
      <rect x="617" y="370" width="3" height={pitDepth} fill="#33281d" />
      <rect x="182" y="396" width="436" height="8" fill="#A39C8D" opacity={seg(s1, 0.33, 0.42) * (dig >= 1 ? 1 : 0)} />
      <rect x="180" y={404 - concreteH} width="440" height={concreteH} fill="url(#concreteGrad)" />
      {pour > 0 && <rect x="180" y={404 - concreteH} width="440" height="2.5" fill="#E2DFD7" />}
      {/* арматурная сетка (видна и сквозь бетон) */}
      <g opacity={rebar > 0 ? 0.95 - 0.55 * pour : 0}>
        <line x1="190" y1="386" x2={190 + 420 * rebar} y2="386" stroke="#8A4F2A" strokeWidth="1.8" />
        <line x1="190" y1="378" x2={190 + 420 * rebar} y2="378" stroke="#8A4F2A" strokeWidth="1.2" />
        {Array.from({ length: 22 }, (_, k) => 190 + k * 20).map((x) => (
          <line key={x} x1={x} y1="376" x2={x} y2="394" stroke="#8A4F2A" strokeWidth="1.3" opacity={x < 190 + 420 * rebar ? 1 : 0} />
        ))}
      </g>
      {/* опалубка над землёй */}
      <g opacity={seg(s1, 0.5, 0.58) * (1 - seg(pN, 2.0, 2.15))}>
        <rect x="172" y="358" width="8" height="14" fill="#B58B54" />
        <rect x="620" y="358" width="8" height="14" fill="#B58B54" />
      </g>

      {/* ===== РАЗМЕТКА УЧАСТКА (этап 1) ===== */}
      <g opacity={surveyOp}>
        {[180, 400, 620].map((x, i) => {
          const t = ease(seg(s0, i * 0.12, i * 0.12 + 0.25));
          return (
            <g key={x} opacity={t} transform={`translate(0 ${(1 - t) * -16})`}>
              <rect x={x - 1.2} y="344" width="2.4" height="30" fill="#8a6d45" />
              <polygon points={`${x + 1},344 ${x + 14},348 ${x + 1},352`} fill="#E0572B" />
            </g>
          );
        })}
        <line
          x1="180" y1="350" x2="620" y2="350" stroke="#E0572B" strokeWidth="1.2"
          pathLength={1} strokeDasharray="1" strokeDashoffset={1 - seg(s0, 0.3, 0.7)}
        />
        <line
          x1="180" y1="373" x2="620" y2="373" stroke="#ffffff" strokeWidth="1.6"
          pathLength={1} strokeDasharray="0.012 0.012" strokeDashoffset={1 - seg(s0, 0.45, 0.85)} opacity="0.8"
        />
        {/* геодезист с теодолитом */}
        <g opacity={seg(s0, 0, 0.15)}>
          <line x1="300" y1="340" x2="290" y2="370" stroke="#4a4a47" strokeWidth="1.4" />
          <line x1="300" y1="340" x2="300" y2="370" stroke="#4a4a47" strokeWidth="1.4" />
          <line x1="300" y1="340" x2="311" y2="370" stroke="#4a4a47" strokeWidth="1.4" />
          <rect x="294" y="330" width="12" height="10" fill="#D6A62C" />
          <rect x="305" y="332" width="6" height="3" fill="#2b2c2a" />
          <Worker x={322 + Math.sin(pN * 12) * 3} y={370} vest="#E0572B" />
        </g>
      </g>

      {/* информационный щит стройплощадки */}
      <g opacity={seg(s0, 0, 0.2)}>
        <rect x="14" y="334" width="2.5" height="36" fill="#6b5a40" />
        <rect x="42" y="334" width="2.5" height="36" fill="#6b5a40" />
        <rect x="8" y="318" width="44" height="22" fill="#F4F1EA" stroke="#A68B65" strokeWidth="1" />
        <path d="M8 322 L20 318 M20 322 L32 318 M32 322 L44 318" stroke="#D6A62C" strokeWidth="3" />
        <rect x="14" y="328" width="30" height="2" fill="#A5A39B" />
        <rect x="14" y="333" width="22" height="2" fill="#A5A39B" />
      </g>

      {/* ===== СТЕНЫ (растут снизу вверх) ===== */}
      <g clipPath="url(#wallClip)">
        <rect x="180" y="236" width="200" height="126" fill="url(#blocks)" />
        <rect x="380" y="176" width="240" height="186" fill="url(#blocks)" />
        <rect x="180" y="236" width="10" height="126" fill="#A7A399" />
        <rect x="370" y="236" width="10" height="126" fill="#A7A399" />
        <rect x="380" y="176" width="10" height="186" fill="#A7A399" />
        <rect x="610" y="176" width="10" height="186" fill="#A7A399" />
      </g>
      {/* торчащая арматура у верхней кромки */}
      {h2 > 0 && (
        <g opacity={1 - seg(h2, 0.94, 1)}>
          {rebarTops.map((r) => {
            const base = Math.max(wallY, r.limit);
            return <line key={r.x} x1={r.x} y1={base - 16} x2={r.x} y2={base + 2} stroke="#8A4F2A" strokeWidth="1.6" />;
          })}
          <line x1="190" y1={Math.max(wallY, 236) - 12} x2="190" y2={Math.max(wallY, 236) + 2} stroke="#8A4F2A" strokeWidth="1.4" />
        </g>
      )}
      {/* межэтажное перекрытие */}
      <g>
        <rect x="180" y="299" width={440 * ease(slabT)} height="7" fill="#8F8B82" />
        <rect x="180" y="299" width={440 * ease(slabT)} height="1.5" fill="#B0ACA2" />
      </g>

      {/* ===== ФАСАД ===== */}
      {/* штукатурка */}
      <g clipPath="url(#renderClip)">
        <rect x="180" y="236" width="200" height="126" fill="url(#wallGrad)" />
        <rect x="380" y="176" width="240" height="186" fill="url(#wallGrad)" />
      </g>
      {rt > 0 && rt < 1 && (
        <rect x="180" y={renderEdge - 4} width="440" height="5" fill="#CFC9BC" opacity="0.7"
          clipPath="url(#wallClip)" />
      )}
      {/* камень (левый объём, снизу вверх) */}
      {stoneRows.map((row, r) => {
        const t = ease(seg(s4, 0.35 + r * 0.045, 0.35 + r * 0.045 + 0.1));
        return (
          <g key={r} opacity={t} transform={`translate(${(1 - t) * -50} 0)`}>
            {row.map((s, i) => (
              <rect
                key={i} x={s.x + 0.4} y={352 - r * 10} width={s.w - 0.8} height="9.4"
                fill={s.tone > 0.66 ? '#8B8680' : s.tone > 0.33 ? '#9A9590' : '#A6A19A'}
              />
            ))}
          </g>
        );
      })}
      {/* цокольный пояс правого объёма */}
      <rect x="380" y="352" width="240" height="10" fill="url(#stoneGrad)" opacity={seg(s4, 0.5, 0.62)} />
      {/* дерево */}
      <g clipPath="url(#woodClip)">
        <rect x="592" y="176" width="28" height="186" fill="url(#woodGrad)" />
        {[0, 1, 2, 3, 4].map((k) => (
          <line key={k} x1={595.5 + k * 5.5} y1="176" x2={595.5 + k * 5.5} y2="362" stroke="#5E3F1C" strokeWidth="0.8" opacity="0.7" />
        ))}
      </g>
      <rect x="380" y="299" width={240 * woodT} height="7" fill="url(#woodGrad)" />

      {/* ===== КРОВЛЯ ===== */}
      <rect x="374" y="170" width={252 * roofR} height="10" fill={roofColor} />
      <rect x="374" y="170" width={252 * roofR} height="2.5" fill="#6a6866" opacity={membrane} />
      <rect x="174" y="230" width={212 * roofL} height="10" fill={roofColor} />
      <rect x="174" y="230" width={212 * roofL} height="2.5" fill="#6a6866" opacity={membrane} />
      <g opacity={hvac}>
        <rect x="560" y="158" width="26" height="12" fill="#C9C6BE" />
        <rect x="563" y="161" width="20" height="2" fill="#8d8a84" />
        <rect x="563" y="165" width="20" height="2" fill="#8d8a84" />
      </g>

      {/* ===== ОКНА ===== */}
      {wins.map((w) => {
        const op = ease(seg(s3, w.at, w.at + 0.12));
        const glassOpen = 1 - 0.5 * seg(s5, 0, 0.6);
        return (
          <g key={w.id}>
            {/* проём виден по мере роста стен */}
            <g clipPath="url(#wallClip)">
              <rect x={w.x} y={w.y} width={w.w} height={w.h} fill="#1f201c" />
            </g>
            {s3 > 0 && (
              <g opacity={op}>
                <Interior win={w} s5={s5} />
                <rect x={w.x} y={w.y} width={w.w} height={w.h} fill="url(#glassGrad)" opacity={0.55 * glassOpen + 0.12} />
                <polygon
                  points={`${w.x + w.w * 0.15},${w.y} ${w.x + w.w * 0.42},${w.y} ${w.x + w.w * 0.12},${w.y + w.h} ${w.x},${w.y + w.h} ${w.x},${w.y + w.h * 0.6}`}
                  fill="#ffffff" opacity="0.13"
                />
                <rect x={w.x - 1} y={w.y - 1} width={w.w + 2} height={w.h + 2} fill="none" stroke="#3a3835" strokeWidth="2.2" />
                {w.id === 'pano' && (
                  <>
                    <line x1={w.x + 90} y1={w.y} x2={w.x + 90} y2={w.y + w.h} stroke="#3a3835" strokeWidth="1.6" />
                    <line x1={w.x} y1={w.y + 60} x2={w.x + w.w} y2={w.y + 60} stroke="#3a3835" strokeWidth="0.9" opacity="0.7" />
                  </>
                )}
              </g>
            )}
          </g>
        );
      })}

      {/* ===== ДВЕРЬ И ТЕРРАСА ===== */}
      <g opacity={doorT} transform={`translate(0 ${(1 - doorT) * -8})`}>
        <rect x="208" y="312" width="40" height="50" fill="#2e2a26" />
        <rect x="213" y="317" width="30" height="45" fill="#4A4540" />
        <rect x="214" y="320" width="3" height="40" fill="#A68B65" opacity="0.8" />
        <circle cx="238" cy="342" r="1.8" fill="#A68B65" />
      </g>
      <g opacity={terraceT}>
        <rect x="104" y="362" width="76" height="8" fill="#D4D0C8" />
        <rect x="104" y="362" width="76" height="2" fill="#E6E3DB" />
        <rect x="104" y="338" width="2" height="24" fill="#B8B5AD" />
        <rect x="176" y="338" width="2" height="24" fill="#B8B5AD" />
        <rect x="104" y="338" width="74" height="1.8" fill="#B8B5AD" />
        <rect x="106" y="341" width="70" height="18" fill="#BFD6E1" opacity="0.35" />
      </g>

      {/* ===== ЛЕСА + РАБОЧИЕ ===== */}
      <g opacity={scaffOp}>
        {poles.map((x) => (
          <line key={x} x1={x} y1="362" x2={x} y2={x < 380 ? topLeft : topRight} stroke="#55534e" strokeWidth="1.5" />
        ))}
        {levels.map((L, li) =>
          [
            { a: 160, b: 380, top: topLeft },
            { a: 380, b: 640, top: topRight },
          ].map((s) =>
            L >= s.top && L <= 322 ? (
              <g key={`${li}-${s.a}`}>
                <rect x={s.a} y={L} width={s.b - s.a} height="2.6" fill="#8a6d45" />
                <line x1={s.a} y1={L - 14} x2={s.b} y2={L - 14} stroke="#55534e" strokeWidth="0.9" />
                {L + 40 <= 362 &&
                  Array.from({ length: Math.round((s.b - s.a) / 80) }, (_, k) => s.a + k * 80).map((bx) => (
                    <line key={bx} x1={bx} y1={L + 40} x2={bx + 80} y2={L} stroke="#55534e" strokeWidth="0.7" opacity="0.7" />
                  ))}
              </g>
            ) : null
          )
        )}
        {topLeft <= 282 && <Worker x={270 + 40 * Math.sin(pN * 5)} y={282 + wob(1)} />}
        {topRight <= 242 && <Worker x={520 + 40 * Math.sin(pN * 4 + 1)} y={242 + wob(2)} vest="#D6A62C" />}
        {rt > 0 && rt < 1 && (
          <Worker
            x={452 + 12 * Math.sin(pN * 20)}
            y={Math.min(322, Math.max(162, levels.find((L) => L >= renderEdge + 6) ?? 322))}
            vest="#E0572B"
          />
        )}
      </g>
      {roofR > 0 && roofR < 1 && <Worker x={374 + 252 * roofR - 6} y={170} vest="#D6A62C" />}

      {/* ===== БАШЕННЫЙ КРАН ===== */}
      <g opacity={craneOp}>
        <path d={tower} fill="none" stroke="#D6A62C" strokeWidth="1.6" />
        <line x1="654" y1="370" x2="654" y2={towerTop} stroke="#D6A62C" strokeWidth="2.2" />
        <line x1="666" y1="370" x2="666" y2={towerTop} stroke="#D6A62C" strokeWidth="2.2" />
        <rect x="646" y="366" width="28" height="6" fill="#6d6b66" />
        {jib > 0 && (
          <g>
            <rect x={jibTip} y={towerTop} width={660 - jibTip} height="9" fill="#D6A62C" opacity="0.9" />
            <rect x="660" y={towerTop} width="85" height="9" fill="#D6A62C" opacity="0.9" />
            <rect x="722" y={towerTop + 9} width="22" height="20" fill="#6d6b66" />
            <rect x="668" y={towerTop + 9} width="15" height="13" fill="#2f3a40" />
            <polygon points={`660,${towerTop - 20} 654,${towerTop} 666,${towerTop}`} fill="#D6A62C" />
            <line x1="660" y1={towerTop - 20} x2={jibTip} y2={towerTop} stroke="#8a7a52" strokeWidth="0.9" />
            <line x1="660" y1={towerTop - 20} x2="745" y2={towerTop} stroke="#8a7a52" strokeWidth="0.9" />
            {jib >= 1 && (
              <g>
                <rect x={trolleyX - 5} y={towerTop + 9} width="10" height="4" fill="#3a3835" />
                <line x1={trolleyX} y1={towerTop + 13} x2={trolleyX} y2={hookY} stroke="#3a3835" strokeWidth="1" />
                <line x1={trolleyX} y1={hookY} x2={trolleyX - 16} y2={hookY + 10} stroke="#3a3835" strokeWidth="0.8" />
                <line x1={trolleyX} y1={hookY} x2={trolleyX + 16} y2={hookY + 10} stroke="#3a3835" strokeWidth="0.8" />
                {pN < 3 ? (
                  <g>
                    <rect x={trolleyX - 18} y={hookY + 10} width="36" height="14" fill="#B8B4AA" stroke="#8d897f" strokeWidth="0.8" />
                    <line x1={trolleyX - 18} y1={hookY + 17} x2={trolleyX + 18} y2={hookY + 17} stroke="#8d897f" strokeWidth="0.6" />
                  </g>
                ) : (
                  <rect x={trolleyX - 22} y={hookY + 10} width="44" height="6" fill="#9c978c" stroke="#7c786f" strokeWidth="0.8" />
                )}
              </g>
            )}
          </g>
        )}
      </g>

      {/* ===== ЭКСКАВАТОР ===== */}
      {exX > -165 && exX < 800 && (
        <g transform={`translate(${exX} 0)`}>
          <rect x="0" y="354" width="104" height="16" rx="8" fill="#2b2c2a" />
          {[12, 34, 56, 78, 92].map((cx) => (
            <circle key={cx} cx={cx} cy="362" r="4" fill="#4a4b48" />
          ))}
          <rect x="8" y="334" width="14" height="18" fill="#4a4946" />
          <rect x="14" y="330" width="64" height="24" fill="#D6A62C" />
          <rect x="44" y="310" width="34" height="22" fill="#D6A62C" />
          <rect x="50" y="314" width="22" height="14" fill="#9FC3D3" opacity="0.75" />
          <g transform={`rotate(${boomA} 76 330)`}>
            <rect x="76" y="326" width="84" height="8" rx="3" fill="#D6A62C" />
            <g transform={`translate(158 330) rotate(${stickA})`}>
              <rect x="-3" y="-3.5" width="56" height="7" rx="3" fill="#C29620" />
              <path d="M52 -6 L72 -2 L66 15 L49 12 Z" fill="#3a3835" />
              {u < -0.2 && <circle cx="62" cy="6" r="5" fill="#6b5a40" />}
            </g>
          </g>
        </g>
      )}

      {/* ===== БЕТОНОМИКСЕР ===== */}
      {truckX < 900 && (
        <g transform={`translate(${truckX} 0)`}>
          <rect x="0" y="355" width="150" height="8" fill="#3a3b38" />
          <path d="M4 336 Q4 306 40 302 L96 312 L100 346 L8 352 Z" fill="#E4E0D6" stroke="#9c988f" strokeWidth="1" />
          <g clipPath="url(#drumClip)" stroke="#D6A62C" strokeWidth="5" opacity="0.9">
            {[-1, 0, 1, 2, 3, 4].map((k) => (
              <line key={k} x1={k * 22 + drumShift - 10} y1="300" x2={k * 22 + drumShift + 8} y2="352" />
            ))}
          </g>
          <rect x="108" y="330" width="40" height="26" fill="#D6A62C" />
          <rect x="130" y="334" width="14" height="10" fill="#9FC3D3" opacity="0.75" />
          {[26, 92, 114, 134].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="362" r="9" fill="#2b2c2a" />
              <circle cx={cx} cy="362" r="3.5" fill="#6d6b66" />
            </g>
          ))}
          <line x1="6" y1="340" x2="-14" y2="364" stroke="#9c988f" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}
      {pour > 0 && pour < 1 && (
        <>
          <line x1={truckX - 14} y1="366" x2={truckX - 14} y2={404 - concreteH} stroke="#B9B5AA" strokeWidth="4" />
          <Worker x={truckX - 46} y={370} vest="#E0572B" />
        </>
      )}

      {/* ===== ЛАНДШАФТ ===== */}
      {/* плитка дорожки */}
      {Array.from({ length: 8 }, (_, i) => {
        const t = seg(s6, i * 0.04, i * 0.04 + 0.12);
        return <rect key={i} x={196 + i * 18} y="371" width="15" height="4" fill="#CFC8B8" opacity={t} />;
      })}
      {/* кусты */}
      {bushes.map((b) => (
        <g key={b.x} transform={`translate(${b.x} 370) scale(${0.05 + 0.95 * ease(b.t)})`} opacity={b.t > 0 ? 1 : 0}>
          <ellipse cx="0" cy="-6" rx={b.r} ry={b.r * 0.55} fill="#5E7040" />
          <ellipse cx={-b.r * 0.4} cy={-b.r * 0.55} rx={b.r * 0.6} ry={b.r * 0.4} fill="#6B7D50" />
          <ellipse cx={b.r * 0.3} cy={-b.r * 0.7} rx={b.r * 0.5} ry={b.r * 0.35} fill="#7A8D5E" />
        </g>
      ))}
      {/* деревья */}
      <g transform={`translate(88 372) scale(${0.05 + 0.95 * tree1})`} opacity={tree1 > 0 ? 1 : 0}>
        <rect x="-3" y="-44" width="6" height="44" fill="#6B5A40" />
        <ellipse cx="0" cy="-58" rx="26" ry="30" fill="#5E7040" />
        <ellipse cx="-6" cy="-64" rx="17" ry="20" fill="#6B7D50" />
        <ellipse cx="9" cy="-52" rx="12" ry="14" fill="#7A8D5E" />
      </g>
      <g transform={`translate(752 372) scale(${0.05 + 0.95 * tree2})`} opacity={tree2 > 0 ? 1 : 0}>
        <rect x="-2.5" y="-34" width="5" height="34" fill="#6B5A40" />
        <ellipse cx="0" cy="-46" rx="20" ry="24" fill="#5E7040" />
        <ellipse cx="4" cy="-50" rx="13" ry="16" fill="#6B7D50" />
      </g>
      {/* мебель на террасе */}
      <g opacity={seg(s6, 0.45, 0.65)}>
        <rect x="124" y="352" width="26" height="2.4" fill="#6b4f35" />
        <rect x="126" y="354" width="1.8" height="8" fill="#6b4f35" />
        <rect x="146" y="354" width="1.8" height="8" fill="#6b4f35" />
        <rect x="112" y="353" width="8" height="9" fill="#A68B65" />
        <rect x="155" y="353" width="8" height="9" fill="#A68B65" />
      </g>
      {/* наружные светильники */}
      <g opacity={lampT}>
        <circle cx="253" cy="318" r="2.6" fill="#FFE9B8" />
        <circle cx="253" cy="318" r="26" fill="url(#lightGlow)" />
        <circle cx="395" cy="292" r="2.6" fill="#FFE9B8" />
        <circle cx="395" cy="292" r="24" fill="url(#lightGlow)" />
        <circle cx="140" cy="340" r="2.2" fill="#FFE9B8" />
        <circle cx="140" cy="340" r="20" fill="url(#lightGlow)" />
      </g>

      {/* золотой час в финале */}
      <rect x="0" y="0" width="800" height="380" fill="#E8A66A" opacity={0.1 * seg(p, 0.86, 1)} pointerEvents="none" />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  Секция                                                             */
/* ------------------------------------------------------------------ */

export default function ConstructionAnimation() {
  const sectionRef = useRef<HTMLElement>(null);
  const targetRef = useRef(0);
  const [p, setP] = useState(0);

  const scrollToPackages = () => {
    const el = document.getElementById('packages');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  // Прыжок к началу этапа по клику
  const jumpToStage = (i: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const scrollable = section.offsetHeight - window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY + (i / N + 0.004) * scrollable;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let cur = targetRef.current;

    const calc = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      targetRef.current = clamp01(-rect.top / scrollable);
    };

    // Плавное «догоняние» целевого прогресса — анимация не дёргается при скролле колесом
    const tick = () => {
      const t = targetRef.current;
      cur += (t - cur) * (reduced ? 1 : 0.12);
      if (Math.abs(t - cur) < 0.0004) cur = t;
      setP(cur);
      raf = cur !== t ? requestAnimationFrame(tick) : 0;
    };

    const onScroll = () => {
      calc();
      if (!raf) raf = requestAnimationFrame(tick);
    };

    calc();
    cur = targetRef.current;
    setP(cur);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const stageIdx = Math.min(N - 1, Math.floor(p * N + 1e-6));
  const stage = stages[stageIdx];
  const local = clamp01(p * N - stageIdx);
  let taskIdx = 0;
  stage.tasks.forEach((t, i) => {
    if (local >= t.at) taskIdx = i;
  });
  const percent = Math.round(p * 100);

  return (
    <section
      id="construction"
      ref={sectionRef}
      aria-label="Процесс строительства виллы"
      style={{ height: `${N * 115}vh`, position: 'relative' }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          backgroundColor: 'var(--charcoal)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 30% 50%, rgba(102,111,89,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(166,139,101,0.05) 0%, transparent 50%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 px-6 lg:px-16 pt-20 pb-0 flex items-center justify-between">
          <span className="section-number" style={{ color: 'rgba(165,163,155,0.5)' }}>
            СТРОИТЕЛЬСТВО
          </span>
          <span className="label-text" style={{ color: 'rgba(165,163,155,0.6)', fontSize: '0.6rem' }}>
            ПРОГРЕСС&nbsp;{percent}%
          </span>
        </div>

        <div className="relative z-10 flex-1 min-h-0 flex flex-col lg:flex-row items-center gap-4 lg:gap-0 px-6 lg:px-16 pb-4 pt-3">
          {/* Сцена */}
          <div className="flex-1 min-h-0 flex items-center justify-center w-full">
            <div
              className="relative w-full overflow-hidden"
              style={{
                aspectRatio: '800 / 520',
                maxWidth: 'min(100%, calc(60vh * 1.538))',
                boxShadow: '0 20px 60px rgba(0,0,0,0.45)',
              }}
              role="img"
              aria-label={`Визуализация: ${stage.label}. ${stage.tasks[taskIdx].text}`}
            >
              <VillaScene p={p} />

              {/* Что происходит прямо сейчас */}
              <div
                className="absolute left-3 top-3 flex items-center gap-2 px-3 py-1.5"
                style={{ backgroundColor: 'rgba(23,25,24,0.78)', backdropFilter: 'blur(4px)' }}
              >
                <span
                  className="inline-block rounded-full"
                  style={{ width: 6, height: 6, backgroundColor: 'var(--bronze)', boxShadow: '0 0 0 3px rgba(166,139,101,0.25)' }}
                />
                <span
                  key={`${stageIdx}-${taskIdx}`}
                  className="label-text"
                  style={{ color: 'var(--warm-white)', fontSize: '0.58rem', letterSpacing: '0.12em' }}
                >
                  {stage.number.replace('ЭТАП ', '')} · {stage.tasks[taskIdx].text}
                </span>
              </div>
              <span
                className="absolute right-3 bottom-2 label-text"
                style={{ color: 'rgba(23,25,24,0.55)', fontSize: '0.45rem' }}
              >
                ИЛЛЮСТРАТИВНАЯ СХЕМА · СРОКИ УТОЧНЯЮТСЯ В ДОГОВОРЕ
              </span>
            </div>
          </div>

          {/* Текст этапа */}
          <div
            className="lg:w-80 xl:w-96 flex-shrink-0 flex flex-col gap-3 lg:pl-12 w-full"
            aria-live="polite"
            aria-atomic="true"
          >
            <div>
              <span className="label-text block mb-2" style={{ color: 'var(--bronze)' }}>
                {stage.number} / {String(N).padStart(2, '0')}
              </span>
              <h3
                key={stageIdx}
                className="font-serif mb-2"
                style={{
                  color: 'var(--warm-white)',
                  fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                  fontWeight: 300,
                  lineHeight: 1.1,
                }}
              >
                {stage.title}
              </h3>
              <p
                className="font-serif italic hidden sm:block"
                style={{ color: 'rgba(247,246,242,0.65)', fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)', lineHeight: 1.45 }}
              >
                {stage.description}
              </p>
            </div>

            {/* Работы текущего этапа — выполненные отмечаются галочкой */}
            <ul className="hidden lg:flex flex-col gap-2" aria-label="Работы текущего этапа">
              {stage.tasks.map((t, i) => (
                <li
                  key={t.text}
                  className="flex items-start gap-2"
                  style={{
                    opacity: i === taskIdx ? 1 : i < taskIdx ? 0.55 : 0.28,
                    transition: 'opacity 0.35s ease',
                  }}
                >
                  <span
                    className="flex-shrink-0 flex items-center justify-center"
                    style={{
                      width: 14,
                      height: 14,
                      marginTop: 1,
                      border: `1px solid ${i <= taskIdx ? 'var(--bronze)' : 'rgba(165,163,155,0.4)'}`,
                      backgroundColor: i < taskIdx ? 'var(--bronze)' : 'transparent',
                    }}
                  >
                    {i < taskIdx && <Check size={9} style={{ color: 'var(--charcoal)' }} />}
                    {i === taskIdx && (
                      <span style={{ width: 4, height: 4, backgroundColor: 'var(--bronze)', display: 'block' }} />
                    )}
                  </span>
                  <span style={{ color: 'var(--warm-white)', fontSize: '0.8125rem', fontWeight: 300, lineHeight: 1.4 }}>
                    {t.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* Навигатор по этапам: заполняется по ходу скролла, по клику — переход */}
            <div className="flex gap-1.5 mt-1" role="tablist" aria-label="Этапы строительства">
              {stages.map((s, i) => (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={i === stageIdx}
                  aria-label={`${s.number}: ${s.title}`}
                  onClick={() => jumpToStage(i)}
                  className="flex-1 py-2"
                  style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  <div style={{ height: 3, backgroundColor: 'rgba(165,163,155,0.25)', position: 'relative' }}>
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        width: `${clamp01(p * N - i) * 100}%`,
                        backgroundColor: 'var(--bronze)',
                      }}
                    />
                  </div>
                </button>
              ))}
            </div>
            <div className="hidden lg:flex flex-wrap gap-x-3 gap-y-1">
              {stages.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => jumpToStage(i)}
                  className="label-text"
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    fontSize: '0.5rem',
                    color: i === stageIdx ? 'var(--warm-white)' : 'rgba(165,163,155,0.5)',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {String(i + 1).padStart(2, '0')} {s.title}
                </button>
              ))}
            </div>

            {stageIdx === N - 1 && local > 0.6 && (
              <button className="btn-primary mt-2 self-start" onClick={scrollToPackages} style={{ fontSize: '0.75rem' }}>
                Пакеты строительства
                <ChevronRight size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
