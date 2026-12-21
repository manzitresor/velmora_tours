import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ArticleBody } from "@/components/ui/article-body";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Velmora Luxury Travel collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main>
      <article className="py-16 md:py-20">
        <Container className="flex max-w-3xl flex-col gap-8">
          <h1 className="text-4xl md:text-5xl">Privacy policy</h1>
          <p className="text-saddle text-sm">Last updated: [DATE]</p>
          <ArticleBody
            blocks={[
              {
                p: `${site.name} ("we", "us") respects your privacy. This policy explains what information we collect through this website and how we use it. The operating entity is [LEGAL COMPANY NAME], [REGISTERED ADDRESS].`,
              },
              { h: "Information we collect" },
              {
                list: [
                  "Information you give us through our inquiry form: your name, email address, phone number if provided, travel dates, number of travellers and message.",
                  "Information you send us by email or phone when you contact us.",
                  "Basic technical data, such as your browser type and pages visited, that our hosting provider records in server logs.",
                ],
              },
              { h: "How we use it" },
              {
                list: [
                  "To reply to your inquiry and design your journey.",
                  "To arrange bookings with lodges, guides and other partners on your behalf, with your agreement.",
                  "To keep our website secure and working properly.",
                ],
              },
              { h: "Who we share it with" },
              {
                p: "We share your details only with the partners needed to deliver your journey, and with service providers who help us run the website, such as our email delivery provider. We do not sell your personal information.",
              },
              { h: "How long we keep it" },
              {
                p: "We keep inquiry details for as long as needed to respond and, if you travel with us, for the period required by law and for our records. You can ask us to delete your information at any time.",
              },
              { h: "Your rights" },
              {
                p: `You may ask to see, correct or delete the personal information we hold about you. Contact us at ${site.email} and we will respond promptly.`,
              },
              { h: "Cookies" },
              {
                p: "This website does not currently use advertising or tracking cookies. If we add analytics in future, we will update this policy and ask for your consent where required.",
              },
              { h: "Changes" },
              {
                p: "We may update this policy from time to time. The date at the top shows when it was last changed.",
              },
            ]}
          />
        </Container>
      </article>
    </main>
  );
}
