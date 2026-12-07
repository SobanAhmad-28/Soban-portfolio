import Link from "next/link";
import { Home, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-16">
      <div className="text-center px-4">
        <p className="font-display text-6xl font-bold text-primary mb-4">404</p>
        <h1 className="text-2xl font-semibold text-on-surface mb-2">
          Page not found
        </h1>
        <p className="text-on-surface-variant mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/">
            <Button variant="primary" size="md">
              <Home className="h-4 w-4" /> Back to home
            </Button>
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 border border-outline-variant hover:border-primary text-on-surface hover:text-primary px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            See selected work
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
