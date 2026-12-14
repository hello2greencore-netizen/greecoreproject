import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

const EFFECTIVE_DATE = "December 13, 2026";
const LEGAL_NAME = "Green Core Heating & Air Inc.";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Green Core Heating & Air collects, uses, and protects your information, including text message (SMS) privacy and your California privacy choices.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const { address } = siteConfig;
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", path: "/" }, { name: "Privacy Policy" }]} />
      <section className="py-14 sm:py-16 lg:py-20">
        <Container size="sm">
          <h1 className="heading-display text-4xl sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted">Effective date: {EFFECTIVE_DATE}</p>

          <div className="post-body mt-8">
            <p>
              This Privacy Policy explains how {LEGAL_NAME} (&quot;Green Core,&quot; &quot;we,&quot; &quot;us&quot;) collects,
              uses, shares, and protects information when you visit greencorehvac.com, contact us, book service, or
              receive text messages from us.
            </p>

            <h2>Text messaging (SMS) privacy</h2>
            <p>
              <strong>
                No mobile information will be shared with third parties or affiliates for marketing or promotional
                purposes. Text messaging originator opt-in data and consent are not shared with any third parties.
              </strong>{" "}
              We use your mobile number only to send the messages you agreed to receive and to run our text messaging
              service. Information may be shared with the service providers that deliver our messages on Green Core&apos;s
              behalf (such as our messaging platform, phone carriers, and the marketing partner that helps us follow up
              on online estimate requests) only as needed to send them.
            </p>
            <p>
              You can stop text messages at any time by replying <strong>STOP</strong>. Reply <strong>HELP</strong>{" "}for
              help. See our <Link href="/terms-of-service">Terms of Service</Link>{" "}for full text messaging terms.
            </p>

            <h2 id="notice-at-collection">Notice at collection (California)</h2>
            <p>When you use our website or contact us, we collect these kinds of personal information:</p>
            <ul>
              <li>
                <strong>Identifiers and contact details:</strong>{" "}name, phone number, email address, service address, and
                online identifiers such as IP address and cookie IDs.
              </li>
              <li>
                <strong>Home and service details:</strong>{" "}your answers about your home and equipment, the options and
                prices you view, photos you send, and appointments you book.
              </li>
              <li>
                <strong>Internet activity:</strong>{" "}pages viewed, device and browser type, and the ad or link that brought
                you to our site.
              </li>
            </ul>
            <p>
              We use this information to give you estimates, schedule and provide service, follow up with you, and measure
              and improve our advertising, as described below. We keep it as described in &quot;How long we keep
              information.&quot; Advertising cookies (such as the Meta Pixel) may count as &quot;selling&quot; or
              &quot;sharing&quot; personal information under California law. You can opt out at any time with the{" "}
              <a href="#your-privacy-choices">Do Not Sell or Share My Personal Information</a>{" "}link at the bottom of
              every page. We do not collect sensitive personal information for the purpose of inferring characteristics
              about you.
            </p>

            <h2>Information we collect</h2>
            <ul>
              <li>
                <strong>Information you give us:</strong>{" "}your name, phone number, email address, service address, details
                about your home and equipment, photos you send, messages, and appointment details.
              </li>
              <li>
                <strong>Online estimate:</strong>{" "}when you use our online estimate, we collect your answers about your
                home and equipment, the options, prices, and financing terms you view, any add-ons you choose, the option
                you pick, any visit or phone call you book, any photos you choose to send us, and your contact information.
                We save this in our scheduling software so our team can follow up with you and confirm your price.
              </li>
              <li>
                <strong>Payment information:</strong>{" "}payments are handled by our payment and scheduling providers. We
                don&apos;t store full card numbers on our website.
              </li>
              <li>
                <strong>Information collected automatically:</strong>{" "}when you visit our website, we and our analytics and
                advertising tools collect device and usage information such as IP address, browser type, pages viewed,
                and how you arrived at our site (including the ad, campaign, or link that brought you here, such as
                tracking tags and ad click IDs), using cookies and similar technologies.
              </li>
            </ul>

            <h2>How we use your information</h2>
            <ul>
              <li>To schedule, provide, and follow up on service, estimates, and installations.</li>
              <li>To send appointment confirmations, reminders, updates, and replies by phone, email, or text.</li>
              <li>To send offers or service reminders, only where you have agreed to receive them.</li>
              <li>To process payments, financing applications you start, warranties, and rebate paperwork.</li>
              <li>To improve our website and services and measure how our advertising performs.</li>
              <li>To meet legal obligations and protect our customers, team, and business.</li>
            </ul>

            <h2>How we share information</h2>
            <p>
              We don&apos;t sell your personal information for money. Some advertising cookies and ad measurement may
              count as &quot;selling&quot; or &quot;sharing&quot; under California law, and you can opt out of that at any
              time (see <a href="#your-privacy-choices">Your privacy choices</a>). We share information only:
            </p>
            <ul>
              <li>
                With service providers that help us run our business, such as scheduling and invoicing software, online
                booking, payment processing, our website chat and messaging platform, email, and website analytics and
                advertising tools (for example Google, Microsoft, and Meta). They may use it only to provide services to
                us.
              </li>
              <li>
                With the marketing partner that runs our online advertising (for example on Facebook and Instagram) and
                helps us follow up on online estimate requests. When you use our online estimate, we share your contact
                information, your estimate answers, the options and prices you viewed, any call or visit you book, and
                the ad that brought you to us (if any) with that partner, so they can help us follow up with you on Green
                Core&apos;s behalf and measure how our ads perform. Unless you have opted out, this can include your
                device and browser details (such as IP address, browser type, and Meta cookie IDs) so Meta can match ad
                results. If you opt out or your browser sends a Global Privacy Control signal, we don&apos;t send those
                device and browser details. The partner may use this information only for Green Core, not for their own
                or anyone else&apos;s marketing.
              </li>
              <li>
                With equipment manufacturers, distributors, utilities, or rebate programs when needed for your warranty,
                permit, or rebate, and with financing providers only if you choose to apply.
              </li>
              <li>When required by law, or to protect the rights and safety of our customers, team, or business.</li>
            </ul>
            <p>
              None of this sharing includes your mobile number or text messaging consent for anyone else&apos;s marketing.
            </p>

            <h2>Cookies and analytics</h2>
            <p>
              Our website uses cookies and similar tools, including Google Analytics, Google Tag Manager, Google Ads,
              Microsoft Clarity, and the Meta Pixel (for Facebook and Instagram advertising), to understand how visitors
              use the site and to measure and improve our advertising. For example, when you finish our online estimate,
              we may tell these tools that a request was made so we can see which ads work. On our online estimate page
              for ads (greencorehvac.com/instant-pricing), advertising cookies such as the Meta Pixel are on when the
              page loads unless you opt out, and a short notice at the bottom of that page lets you opt out or change
              your settings. On the rest of our site, our cookie banner asks first. You can turn off advertising cookies
              at any time with the &quot;Do Not Sell or Share My Personal Information&quot; link at the bottom of every
              page, and you can also manage cookies in your browser settings, Google&apos;s ad settings, or your Facebook
              and Instagram ad preferences. We treat a Global Privacy Control (GPC) signal from your browser as a request
              to opt out of selling and sharing. Our site does not respond to browser &quot;Do Not Track&quot; signals.
            </p>

            <h2>How long we keep information</h2>
            <p>
              We keep customer and job records as long as needed to provide service, honor warranties, and meet legal,
              tax, and licensing requirements, then delete or de-identify them. Online estimate requests that don&apos;t
              become jobs are kept as long as needed to follow up and for our business records. Cookie choices are
              remembered for up to 12 months.
            </p>

            <h2>How we protect information</h2>
            <p>
              We use reasonable administrative, technical, and physical safeguards. No method of storage or transmission
              is completely secure, so we can&apos;t guarantee absolute security.
            </p>

            <h2 id="your-privacy-choices">Your privacy choices and California privacy rights</h2>
            <ul>
              <li>
                <strong>Do Not Sell or Share My Personal Information:</strong>{" "}use the link at the bottom of any page to
                open your cookie settings and turn off advertising cookies, or call or email us. Your choice is saved in
                that browser.
              </li>
              <li>
                <strong>Global Privacy Control:</strong>{" "}if your browser sends a GPC signal, we automatically treat it as
                an opt-out of selling and sharing for that browser. You&apos;ll see &quot;Opt-out request honored&quot;
                next to the link at the bottom of the page.
              </li>
              <li>
                <strong>Know, correct, and delete:</strong>{" "}contact us to ask what personal information we have about
                you, or to correct or delete it. We&apos;ll confirm your request and respond within 45 days. You can use an
                authorized agent to make a request for you.
              </li>
              <li>
                <strong>No discrimination:</strong>{" "}we won&apos;t treat you differently, or charge you different prices,
                for using any of these rights.
              </li>
              <li>Reply STOP to any text to stop text messages.</li>
              <li>Use the unsubscribe link in any marketing email.</li>
              <li>
                California residents may also ask what personal information we have shared with third parties for their
                direct marketing purposes; we don&apos;t share it for that purpose.
              </li>
            </ul>

            <h2>Children&apos;s privacy</h2>
            <p>
              Our website and services are meant for adults. We don&apos;t knowingly collect personal information from
              children under 13, and we don&apos;t sell or share personal information of anyone we know is under 16.
            </p>

            <h2>Changes to this policy</h2>
            <p>
              We may update this policy from time to time. The effective date at the top shows when it last changed.
            </p>

            <h2>Contact us</h2>
            <p>
              {LEGAL_NAME}
              <br />
              {address.street}, {address.city}, {address.state} {address.zip}
              <br />
              Phone: <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
              <br />
              Email: <a href={siteConfig.emailHref}>{siteConfig.email}</a>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
