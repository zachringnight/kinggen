export default function NotFound() {
  return (
    <section className="container py-12 text-center">
      <h1 className="font-heading text-3xl">Page Not Found</h1>
      <p className="mt-4 text-gray-700">Sorry, we couldn’t find the page you’re looking for.</p>
      <a href="/" className="btn btn-primary mt-6 inline-block">Go Home</a>
    </section>
  );
}
