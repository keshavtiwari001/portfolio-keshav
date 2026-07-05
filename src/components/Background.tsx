/**
 * Fixed, decorative background layer: a faint grid overlay plus two
 * blurred, animated "glow blobs". Purely presentational, so it's marked
 * aria-hidden and kept out of the tab order / accessibility tree.
 *
 * The grid's two overlapping linear-gradients are kept as inline style
 * because Tailwind has no utility for multi-layer `background-image`
 * gradients used purely as a decorative texture; expressing it as an
 * arbitrary-value class would be far less readable than the CSS itself.
 */
export default function Background() {
  const gridStyle = {
    backgroundImage:
      'linear-gradient(rgba(0, 229, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.03) 1px, transparent 1px)',
    backgroundSize: '40px 40px',
  };

  return (
    <div aria-hidden="true">
      <div className="pointer-events-none fixed inset-0 -z-20 h-screen w-screen" style={gridStyle} />
      <div className="pointer-events-none fixed -left-[10%] -top-[10%] -z-10 h-[40vw] w-[40vw] animate-float rounded-full opacity-40 blur-[100px] [background:radial-gradient(circle,theme(colors.neon.purple),transparent_70%)]" />
      <div className="pointer-events-none fixed -bottom-[10%] -right-[10%] -z-10 h-[35vw] w-[35vw] animate-float rounded-full opacity-40 blur-[100px] [animation-delay:-5s] [background:radial-gradient(circle,theme(colors.neon.cyan),transparent_70%)]" />
    </div>
  );
}
