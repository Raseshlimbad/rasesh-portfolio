/** Ripe and unripe bor. The colours are for looks only and carry no data. */
const looks = [
  { skin: '#c9de3f', shade: '#94ab1e' },
  { skin: '#ffc02e', shade: '#d08a0c' },
  { skin: '#a63d1c', shade: '#6f2210' },
  { skin: '#8fbf3a', shade: '#5f8a1c' },
  { skin: '#d9662a', shade: '#9c3d12' },
];

export const LOOKS = looks.length;

/** Draws each kind once, so a frame is only a stack of image copies. */
export function berrySprites(radius: number, ratio: number) {
  return looks.map(({ skin, shade }) => {
    const size = Math.ceil(radius * 2 * ratio) + 2;
    const sprite = document.createElement('canvas');
    sprite.width = size;
    sprite.height = size;
    const pen = sprite.getContext('2d')!;
    pen.translate(size / 2, size / 2);
    const r = radius * ratio;

    pen.beginPath();
    pen.arc(0, 0, r, 0, Math.PI * 2);
    pen.fillStyle = shade;
    pen.fill();
    pen.clip();
    pen.beginPath();
    pen.arc(-r * 0.2, -r * 0.22, r * 0.95, 0, Math.PI * 2);
    pen.fillStyle = skin;
    pen.fill();
    pen.beginPath();
    pen.ellipse(-r * 0.38, -r * 0.42, r * 0.24, r * 0.13, -0.7, 0, Math.PI * 2);
    pen.fillStyle = 'rgb(255 255 255 / 0.75)';
    pen.fill();
    pen.beginPath();
    pen.arc(r * 0.45, r * 0.4, r * 0.13, 0, Math.PI * 2);
    pen.fillStyle = '#2b0a24';
    pen.fill();
    return sprite;
  });
}
