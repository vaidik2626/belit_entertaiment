import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col justify-center pt-28">
      <p className="t-small text-ash">404</p>
      <h1 className="t-h1 mt-4 max-w-[14ch]">This page has left the stage.</h1>
      <p className="t-lead mt-6 max-w-[44ch] text-bone/65">
        The link may be out of date, or the page has moved. Head back to the homepage to keep exploring.
      </p>
      <div className="mt-10">
        <ButtonLink href="/">Back to Home</ButtonLink>
      </div>
    </section>
  );
}
