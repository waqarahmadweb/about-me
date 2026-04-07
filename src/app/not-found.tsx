import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center justify-center py-32 text-center">
      <p className="font-mono text-6xl font-bold text-teal-500">404</p>
      <h1 className="text-text-primary mt-4 text-2xl font-bold">
        Page not found
      </h1>
      <p className="text-text-secondary mt-2">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="text-surface-0 mt-8 rounded-md bg-teal-500 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-teal-400"
      >
        Go Home
      </Link>
    </Container>
  );
}
