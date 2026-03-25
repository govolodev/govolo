import Link from 'next/link';
import { getDestinations, getPackages, getTestimonials } from '@/components/api';
import EnquiryForm from '@/components/EnquiryForm';

export default async function HomePage() {
  const [packages, destinations, testimonials] = await Promise.all([
    getPackages(),
    getDestinations(),
    getTestimonials()
  ]);

  return (
    <>
      <section className="hero">
        <div className="hero-card">
          <h1>Discover The World With GoVolo Tours</h1>
          <p>
            Premium international journeys with curated itineraries, transparent inclusions,
            and expert travel support for Europe, Asia, and the Middle East.
          </p>
          <Link href="/packages" className="cta">Explore Tour Packages</Link>
        </div>
        <EnquiryForm />
      </section>

      <section className="section">
        <h2>Featured International Packages</h2>
        <div className="grid">
          {packages.slice(0, 6).map((pkg) => (
            <article className="card" key={pkg.id}>
              <img src={pkg.hero_image} alt={pkg.title} loading="lazy" />
              <div className="card-content">
                <div className="badge">{pkg.destination_name}</div>
                <h3>{pkg.title}</h3>
                <p>{pkg.duration_days} Days | Starting from {pkg.starting_price}</p>
                <Link href={`/packages/${pkg.slug}`}>View Details</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Top Destinations</h2>
        <div className="grid">
          {destinations.slice(0, 3).map((destination) => (
            <article className="card" key={destination.id}>
              <img src={destination.hero_image} alt={destination.name} loading="lazy" />
              <div className="card-content">
                <h3>{destination.name}</h3>
                <p>{destination.short_description}</p>
                <Link href="/destinations">Explore More</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Traveler Reviews</h2>
        <div className="grid">
          {testimonials.slice(0, 3).map((review) => (
            <article className="card" key={review.id}>
              <div className="card-content">
                <h3>{review.name}</h3>
                <p>{'⭐'.repeat(review.rating)}</p>
                <p>{review.review}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
