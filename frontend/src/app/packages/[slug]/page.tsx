import { Metadata } from 'next';
import EnquiryForm from '@/components/EnquiryForm';
import { getPackageBySlug } from '@/components/api';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const tour = await getPackageBySlug(params.slug);
  if (!tour) {
    return { title: 'Package not found | GoVolo Tours' };
  }
  return {
    title: tour.seo_title || `${tour.title} | GoVolo Tours`,
    description: tour.seo_description || `${tour.duration_days} day package to ${tour.destination_name}.`,
  };
}

export default async function PackageDetailPage({ params }: { params: { slug: string } }) {
  const tour = await getPackageBySlug(params.slug);

  if (!tour) {
    return <section className="section"><h1>Package not found</h1></section>;
  }

  return (
    <section className="section">
      <h1>{tour.title}</h1>
      <img src={tour.hero_image} alt={tour.title} style={{ width: '100%', borderRadius: 12, maxHeight: 420, objectFit: 'cover' }} />
      <p><strong>Destination:</strong> {tour.destination_name}</p>
      <p><strong>Duration:</strong> {tour.duration_days} Days</p>
      <p><strong>Starting Price:</strong> {tour.starting_price}</p>

      <h2>Highlights</h2>
      <ul>{tour.highlights.map((item) => <li key={item}>{item}</li>)}</ul>

      <h2>Itinerary (Day-wise)</h2>
      <p>Detailed itinerary, activities, sightseeing, and accommodation notes are fetched from backend itinerary module.</p>

      <h2>Inclusions</h2>
      <ul>{tour.inclusions.map((item) => <li key={item}>{item}</li>)}</ul>

      <h2>Exclusions</h2>
      <ul>{tour.exclusions.map((item) => <li key={item}>{item}</li>)}</ul>

      <div style={{ marginTop: 20 }}>
        <EnquiryForm packageSlug={tour.slug} />
      </div>
    </section>
  );
}
