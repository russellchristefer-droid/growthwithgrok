import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/legal")({
  component: LegalPage,
});

const sections = [
  {
    title: "1. Who publishes this Site",
    body: "This website, “Growth with Grok” (the “Site”), is published by XDruid-I ALPHA LLC (“we,” “us”). XDruid-I ALPHA LLC is a business and holds an employer identification number. That number is not printed on this Site. “Growth with Grok” is the name of this guide. XDruid-I ALPHA LLC owns the original lesson text on the Site, except for third-party names used only to identify other parties’ products.",
  },
  {
    title: "2. Educational purpose only",
    body: "The Site is an independent educational guide about how to write questions. It is not legal advice, medical advice, mental-health advice, financial advice, tax advice, employment advice, or any other professional advice. Nothing on the Site, including examples about a job, rent, health, or money, is a recommendation for your situation. Use of the Site does not create an attorney-client relationship, a doctor-patient relationship, an advisor-client relationship, or any fiduciary duty owed by XDruid-I ALPHA LLC.",
  },
  {
    title: "3. No affiliation",
    body: "Grok is a trademark of SpaceX Super Intelligence LLC. XDruid-I ALPHA LLC is not SpaceX Super Intelligence LLC, SpaceXSI, or any of their affiliates, and is not their partner, agent, sponsor, or representative. This Site is not part of the required course at learn.grok.com. XDruid-I ALPHA LLC claims no right in the Grok name or in any SpaceXSI mark. Those names are used only to identify that company’s service. This Site is not made, sponsored, endorsed, or approved by SpaceX Super Intelligence LLC. Their logo is not displayed, because their brand rules require the logo exactly as they supply it and not placed so that it appears to form a new mark with another name. The lessons at learn.grok.com are published by SpaceXSI, not by XDruid-I ALPHA LLC.",
  },
  {
    title: "4. Examples are not facts",
    body: "Names, pay figures, dates, invoices, and other details in the lessons are illustrations. They do not describe a real person, employer, or transaction. A sample message is a pattern for you to rewrite. It is not a statement of fact and not an instruction to leave a job, spend money, or take any other action.",
  },
  {
    title: "5. No warranty",
    body: "The Site is provided “as is” and “as available.” To the fullest extent permitted by law, XDruid-I ALPHA LLC disclaims all warranties, express or implied, including warranties of accuracy, completeness, merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Site will be uninterrupted or free of error, or that any method on the Site will produce a particular answer from any AI service.",
  },
  {
    title: "6. Your responsibility",
    body: "You are responsible for what you send to Grok, to a Bot, or to any other service, and for any decision you make after reading this Site. An AI reply can be wrong, incomplete, or out of date. Before you rely on a number, a quotation, a source, or a suggestion about work, health, money, or any other matter, open the underlying source yourself and, where the decision calls for it, consult a qualified professional. XDruid-I ALPHA LLC does not receive, store, or act on the messages you send to third-party services.",
  },
  {
    title: "7. Third-party sites and services",
    body: "Links to learn.grok.com, spacexsi.com, and any other third-party site are provided for reference. Those sites and services are not under XDruid-I ALPHA LLC’s control. When you leave this Site, the other party’s terms and privacy policy apply. XDruid-I ALPHA LLC is not responsible for the content, availability, or practices of any third-party site or AI service.",
  },
  {
    title: "8. Limitation of liability",
    body: "To the fullest extent permitted by applicable law, XDruid-I ALPHA LLC and its members, managers, and agents will not be liable for any direct, indirect, incidental, consequential, special, or punitive loss or damage arising out of or related to your use of the Site, your reliance on its content, or your use of any third-party service, even if we have been advised of the possibility of such loss. If the law does not allow a particular exclusion, that exclusion applies only to the extent the law allows.",
  },
  {
    title: "9. Copyright",
    body: "© 2026 XDruid-I ALPHA LLC. All rights reserved. You may not copy the lesson text for a competing product or present it as your own. You may quote a short passage for your own private study, with credit to XDruid-I ALPHA LLC and a link to this Site.",
  },
  {
    title: "10. Changes",
    body: "XDruid-I ALPHA LLC may update this disclaimer by posting a new version on this page. The date below is the date of the current version. Your continued use of the Site after a change is posted is your acceptance of the updated disclaimer.",
  },
  {
    title: "11. Company records",
    body: "The legal name of the publisher is XDruid-I ALPHA LLC. That name is the name used on this Site and in the GitHub repository russellchristefer-droid/growthwithgrok. The lesson text is a record of the company. XDruid-I ALPHA LLC holds an employer identification number. The number is kept with the company records and is not published here. This page does not state a formation state, a registered agent, or a street address, because those facts are not supplied on the Site. Do not treat a personal name on a GitHub account as a substitute for the company name.",
  },
  {
    title: "12. Privacy",
    body: "This Site does not ask you to make an account. Lesson progress, points, and streak are stored in your browser under the key brief-progress-v1. XDruid-I ALPHA LLC does not receive, sell, or share that record. Clearing the site data on your device deletes it. Messages you paste into Grok, a Bot, or another service are sent by you to that service, not to XDruid-I ALPHA LLC.",
  },
];

function LegalPage() {
  return (
    <article className="mx-auto flex max-w-2xl flex-col gap-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-mark">XDruid-I ALPHA LLC</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Legal disclaimer</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">Effective December 10, 2026. Please read this before you use the Site.</p>
      </header>
      {sections.map((section) => (
        <section key={section.title}>
          <h2 className="font-display text-2xl font-semibold tracking-tight">{section.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink">{section.body}</p>
        </section>
      ))}
    </article>
  );
}
