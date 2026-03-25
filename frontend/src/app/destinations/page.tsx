import Link from 'next/link';
import { getDestinations } from '@/components/api';

export default async function DestinationsPage() {
  const destinations = await getDestinations();
  return (
    <section className="section">
      <h1>Destinations</h1>
      <div className="grid">
        {destinations.map((destination) => (
          <article className="card" key={destination.id}>
            <img src={destination.hero_image} alt={destination.name} loading="lazy" />
            <div className="card-content">
              <div className="badge">{destination.region}</div>
              <h3>{destination.name}</h3>
              <p>{destination.short_description}</p>
              <Link href={`/destinations/${destination.slug}`}>View destination</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
