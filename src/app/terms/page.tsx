import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ArticleBody } from "@/components/ui/article-body";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms that apply to using the Velmora Luxury Travel website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main>
      <article className="py-16 md:py-20">
        <Container className="flex max-w-3xl flex-col gap-8">
          <h1 className="text-4xl md:text-5xl">Terms of use</h1>
          <p className="text-saddle text-sm">Last updated: [DATE]</p>
          <ArticleBody
            blocks={[
              {
                p: `These terms apply to your use of the ${site.name} website, operated by [LEGAL COMPANY NAME]. By using the site you agree to them.`,
              },
              { h: "Information on this site" },
              {
                p: "We take care to keep the information on this website accurate, but itineraries, availability, permit rules and prices change. Content here is a guide only and is not a contract. Your confirmed proposal and booking terms set out what is included in your journey.",
              },
              { h: "Inquiries and bookings" },
              {
                p: "Sending an inquiry does not create a booking. A booking is confirmed only when you accept our written proposal and any required deposit is received. Specific payment, change and cancellation terms are set out in your proposal.",
              },
              { h: "Intellectual property" },
              {
                p: "The text, design and images on this site belong to us or our licensors. Please do not copy or reuse them without permission.",
              },
              { h: "Third-party links" },
              {
                p: "We may link to other websites for your convenience. We are not responsible for their content or practices.",
              },
              { h: "Limitation of liability" },
              {
                p: "To the extent the law allows, we are not liable for loss arising from your use of this website. Nothing here limits any rights you have by law.",
              },
              { h: "Contact" },
              {
                p: `Questions about these terms? Email ${site.email} or call ${site.phone}.`,
              },
            ]}
          />
        </Container>
      </article>
    </main>
  );
}
