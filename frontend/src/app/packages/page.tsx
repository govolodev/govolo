import Link from 'next/link';
import { getPackages } from '@/components/api';

export default async function PackagesPage() {
  const packages = await getPackages();

  return (
    <section className="section">
      <h1>Tour Packages</h1>
      <div className="grid">
        {packages.map((pkg) => (
          <article className="card" key={pkg.id}>
            <img src={pkg.hero_image} alt={pkg.title} loading="lazy" />
            <div className="card-content">
              <div className="badge">{pkg.destination_name}</div>
              <h3>{pkg.title}</h3>
              <p>{pkg.duration_days} Days | Starting from {pkg.starting_price}</p>
              <Link href={`/packages/${pkg.slug}`}>View Overview & Itinerary</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
