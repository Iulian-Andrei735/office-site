// apps/web/src/routes/_authed/forbidden.tsx — the page at /forbidden: a 403, signed in but not allowed
import { createFileRoute, Link } from "@tanstack/react-router";
import { buttonVariants } from "@/components/ui/button";

export const Route = createFileRoute("/_authed/forbidden")({
  component: Forbidden,
});

function Forbidden() {
  return (
    <>
      <p className="text-muted-foreground font-mono text-sm">403</p>
      <h1 className="text-3xl font-semibold">
        Only an admin can open this page
      </h1>
      <p className="text-muted-foreground max-w-prose">
        You are signed in, but this is an admin's work. Ask an admin if you need
        it done.
      </p>
      <Link className={buttonVariants({ variant: "outline" })} to="/">
        Back home
      </Link>
    </>
  );
}
