import EnquiryForm from '@/components/EnquiryForm';

export default function ContactPage() {
  return (
    <section className="section">
      <h1>Contact Us</h1>
      <p>Phone: +91 90000 12345</p>
      <p>Email: hello@govolotours.com</p>
      <p>WhatsApp: https://wa.me/919000012345</p>
      <p>Office: Bengaluru, India</p>
      <EnquiryForm />
    </section>
  );
}
