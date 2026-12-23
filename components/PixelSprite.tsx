// Renders PICO-8 style pixel art from a grid of palette keys.
// Each sprite pixel is drawn as a PIXEL_SIZE x PIXEL_SIZE screen-pixel square.
// Characters missing from the palette (e.g. ".") are transparent.

export const PIXEL_SIZE = 10;

type PixelSpriteProps = {
  rows: string[];
  palette: Record<string, string>;
  className?: string;
};

const PixelSprite = ({ rows, palette, className }: PixelSpriteProps) => {
  const width = Math.max(...rows.map((row) => row.length));
  const height = rows.length;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      width={width * PIXEL_SIZE}
      height={height * PIXEL_SIZE}
      shapeRendering="crispEdges"
      aria-hidden
    >
      {rows.flatMap((row, y) =>
        [...row].map((key, x) =>
          palette[key] ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={palette[key]} />
          ) : null
        )
      )}
    </svg>
  );
};

export default PixelSprite;
