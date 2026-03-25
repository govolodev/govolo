export default function GalleryPage() {
  const images = [
    'https://images.unsplash.com/photo-1530789253388-582c481c54b0',
    'https://images.unsplash.com/photo-1467269204594-9661b134dd2b',
    'https://images.unsplash.com/photo-1526772662000-3f88f10405ff',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
    'https://images.unsplash.com/photo-1527631746610-bca00a040d60',
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828'
  ];

  return (
    <section className="section">
      <h1>Travel Gallery</h1>
      <div className="grid">
        {images.map((src) => (
          <article key={src} className="card"><img src={`${src}?auto=format&fit=crop&w=1000&q=80`} alt="Travel memory" loading="lazy" /></article>
        ))}
      </div>
    </section>
  );
}
