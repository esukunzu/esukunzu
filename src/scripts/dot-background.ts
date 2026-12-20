// The field of plus signs behind the home page. Signs near the cursor fade in,
// grow, rotate and shift from cream to gold.

const GAP = 48; // spacing between glyphs
const ARM = 7; // half-length of each plus arm at rest
const THICKNESS = 1.6; // arm thickness
const RADIUS = 250; // cursor influence radius

const CREAM = { r: 236, g: 231, b: 220 };
const GOLD = { r: 201, g: 162, b: 90 };

interface Dot {
  x: number;
  y: number;
  reveal: number;
  gold: number;
}

function start(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  let dots: Dot[] = [];
  let width = 0;
  let height = 0;

  const pointer = { x: -9999, y: -9999 };
  const smooth = { x: -9999, y: -9999 };

  function build(): void {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    dots = [];
    const cols = Math.ceil(width / GAP) + 1;
    const rows = Math.ceil(height / GAP) + 1;
    const offsetX = (width - (cols - 1) * GAP) / 2;
    const offsetY = (height - (rows - 1) * GAP) / 2;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        dots.push({ x: offsetX + col * GAP, y: offsetY + row * GAP, reveal: 0, gold: 0 });
      }
    }
  }

  function render(): void {
    ctx.clearRect(0, 0, width, height);

    smooth.x += (pointer.x - smooth.x) * 0.12;
    smooth.y += (pointer.y - smooth.y) * 0.12;

    for (const dot of dots) {
      const dx = dot.x - smooth.x;
      const dy = dot.y - smooth.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const influence = Math.max(0, 1 - distance / RADIUS);
      const target = influence * influence;

      dot.reveal += (target - dot.reveal) * 0.16;
      dot.gold += (target - dot.gold) * 0.14;
      if (dot.reveal < 0.004) continue;

      const alpha = dot.reveal;
      const scale = 1 + dot.gold * 4.1; // zoom IN toward the cursor
      const rotation = dot.gold * (Math.PI / 3); // rotate toward 60 degrees
      const arm = ARM * scale;
      const half = THICKNESS / 2;

      const r = Math.round(CREAM.r + (GOLD.r - CREAM.r) * dot.gold);
      const g = Math.round(CREAM.g + (GOLD.g - CREAM.g) * dot.gold);
      const b = Math.round(CREAM.b + (GOLD.b - CREAM.b) * dot.gold);

      ctx.save();
      ctx.translate(dot.x, dot.y);
      ctx.rotate(rotation);
      if (dot.gold > 0.05) {
        ctx.shadowColor = `rgba(${GOLD.r}, ${GOLD.g}, ${GOLD.b}, ${alpha * dot.gold * 0.7})`;
        ctx.shadowBlur = 8 * dot.gold;
      }
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
      ctx.fillRect(-arm, -half, arm * 2, THICKNESS); // horizontal arm
      ctx.fillRect(-half, -arm, THICKNESS, arm * 2); // vertical arm
      ctx.restore();
    }

    requestAnimationFrame(render);
  }

  window.addEventListener(
    "pointermove",
    (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    },
    { passive: true },
  );

  window.addEventListener("pointerleave", () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  let resizeTimer: number | undefined;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(build, 150);
  });

  build();
  requestAnimationFrame(render);
}

const canvas = document.getElementById("dot-bg") as HTMLCanvasElement | null;
const ctx = canvas?.getContext("2d");
if (canvas && ctx) start(canvas, ctx);
