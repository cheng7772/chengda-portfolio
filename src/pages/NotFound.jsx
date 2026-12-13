import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center py-24 text-center">
      <p className="font-display text-8xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-muted">
        The page you're looking for doesn't exist.
      </p>
      <div className="mt-8">
        <Button to="/">Back to Home</Button>
      </div>
    </section>
  );
}
