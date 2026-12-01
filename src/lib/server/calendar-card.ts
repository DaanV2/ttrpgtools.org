import { Resvg } from '@resvg/resvg-js';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import satori from 'satori';
import { allMoonsAt } from '$lib/calendar/day-functions';
import { day_info, ordinal } from '$lib/calendar/month-functionts';

export const card_width = 1200;
export const card_height = 630;

// Dark theme tokens from app.css, previews are shown outside of the site so there is no theme to follow
const colors = {
  page: '#222831',
  surface: '#2c323b',
  border: '#414852',
  text: '#eeeeee',
  muted: '#a3a9b3',
  accent: '#76abae',
  moon_lit: '#f1e6c4',
  moon_dark: '#3a404a'
};

type Node = { type: string; props: Record<string, unknown> };

function h(type: string, props: Record<string, unknown>, ...children: (Node | string)[]): Node {
  return { type, props: { ...props, children } };
}

/**
 * Draws a moon phase emoji as an svg, satori can't render emoji without extra assets.
 * The lit part is the right half of the disc plus or minus an ellipse shaped terminator.
 */
function moonSvg(moon: string): string {
  const shapes: Record<string, { rx: number; gibbous: boolean; left: boolean } | 'new' | 'full'> = {
    '🌑': 'new',
    '🌒': { rx: 30, gibbous: false, left: false },
    '🌔': { rx: 30, gibbous: true, left: false },
    '🌕': 'full',
    '🌖': { rx: 30, gibbous: true, left: true },
    '🌘': { rx: 30, gibbous: false, left: true }
  };
  const shape = shapes[moon] ?? 'new';

  let lit = '';
  if (shape === 'full') {
    lit = `<circle cx="50" cy="50" r="48" fill="${colors.moon_lit}"/>`;
  } else if (shape !== 'new') {
    const sweep = shape.gibbous ? 1 : 0;
    const flip = shape.left ? ' transform="translate(100 0) scale(-1 1)"' : '';
    lit = `<path${flip} d="M50 2 A48 48 0 0 1 50 98 A${shape.rx} 48 0 0 ${sweep} 50 2 Z" fill="${colors.moon_lit}"/>`;
  }

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">` +
    `<circle cx="50" cy="50" r="48" fill="${colors.moon_dark}" stroke="${colors.border}" stroke-width="2"/>` +
    lit +
    `</svg>`;

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

let fonts: Promise<Buffer[]> | undefined;
function loadFonts() {
  fonts ??= Promise.all(
    ['400', '700'].map((weight) =>
      readFile(resolve(`node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`))
    )
  );
  return fonts;
}

/** Renders the same information as the day popover on the calendar into a png */
export async function renderDayCard(day_of_year: number): Promise<Uint8Array> {
  const day = day_info(day_of_year);
  const moons = allMoonsAt(day_of_year);
  const [regular, bold] = await loadFonts();

  const moonImg = (moon: string, size: number) =>
    h('img', { src: moonSvg(moon), width: size, height: size });

  const tree = h(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        width: card_width,
        height: card_height,
        padding: '56px',
        backgroundColor: colors.page,
        color: colors.text,
        fontFamily: 'Inter'
      }
    },
    h(
      'div',
      {
        style: {
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 30,
          color: colors.muted
        }
      },
      h('span', { style: { color: colors.accent, fontWeight: 700 } }, 'ttrpg tools'),
      h('span', {}, 'Calendar')
    ),
    h(
      'div',
      {
        style: {
          display: 'flex',
          flex: 1,
          marginTop: '32px',
          padding: '48px 56px',
          borderRadius: '24px',
          border: `2px solid ${colors.border}`,
          backgroundColor: colors.surface,
          justifyContent: 'space-between'
        }
      },
      h(
        'div',
        { style: { display: 'flex', flexDirection: 'column' } },
        h(
          'div',
          { style: { display: 'flex', alignItems: 'flex-end', gap: '20px' } },
          moonImg(moons[0], 120),
          moonImg(moons[1], 96),
          moonImg(moons[2], 72)
        ),
        h('div', { style: { marginTop: '36px', fontSize: 80, fontWeight: 700 } }, day.day_name),
        h(
          'div',
          {
            style: {
              display: 'flex',
              flexDirection: 'column',
              marginTop: '16px',
              fontSize: 34,
              color: colors.muted
            }
          },
          h('span', {}, `${ordinal(day.day_of_month)} day of the month`),
          h('span', {}, `${ordinal(day.day_of_year)} day of the year`),
          h('span', {}, `month: ${day.month_name}`)
        )
      ),
      h(
        'div',
        {
          style: {
            display: 'flex',
            alignItems: 'flex-end',
            fontSize: 200,
            fontWeight: 700,
            lineHeight: 1,
            color: colors.accent
          }
        },
        `${day.day_of_year}`
      )
    )
  );

  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], {
    width: card_width,
    height: card_height,
    fonts: [
      { name: 'Inter', data: regular, weight: 400, style: 'normal' },
      { name: 'Inter', data: bold, weight: 700, style: 'normal' }
    ]
  });

  return new Resvg(svg, { fitTo: { mode: 'width', value: card_width } }).render().asPng();
}
