import { Metadata } from 'next';
import { getDestinationBySlug, getPackages } from '@/components/api';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const destination = await getDestinationBySlug(params.slug);
  if (!destination) {
    return { title: 'Destination not found | GoVolo Tours' };
  }
  return {
    title: destination.seo_title || `${destination.name} Tours | GoVolo Tours`,
    description: destination.seo_description || destination.short_description,
  };
}

export default async function DestinationDetailPage({ params }: { params: { slug: string } }) {
  const [destination, packages] = await Promise.all([
    getDestinationBySlug(params.slug),
    getPackages(),
  ]);

  if (!destination) {
    return <section className="section"><h1>Destination not found</h1></section>;
  }

  const destinationPackages = packages.filter((item) => item.destination_slug === destination.slug);

  return (
    <section className="section reveal">
      <h1>{destination.name}</h1>
      <img src={destination.hero_image} alt={destination.name} style={{ width: '100%', borderRadius: 14, maxHeight: 420, objectFit: 'cover' }} />
      <p>{destination.short_description}</p>
      <h2>Popular Packages</h2>
      <div className="grid">
        {destinationPackages.map((pkg) => (
          <article className="card" key={pkg.id}>
            <img src={pkg.hero_image} alt={pkg.title} loading="lazy" />
            <div className="card-content">
              <h3>{pkg.title}</h3>
              <p>{pkg.duration_days} Days | {pkg.starting_price}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
