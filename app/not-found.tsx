import { StatusScreen } from "@/components/layout/StatusScreen";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main>
      <StatusScreen title="This connection leads nowhere" text="The page you asked for does not exist or has been moved.">
        <ButtonLink href="/">Go to the homepage</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">Contact us</ButtonLink>
      </StatusScreen>
    </main>
  );
}
