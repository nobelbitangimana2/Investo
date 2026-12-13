// Put this file at: frontend/app/delete-account/page.tsx
// Replace SUPPORT_EMAIL with an inbox that someone really reads.
const SUPPORT_EMAIL = "support@investo.fund";

export default function DeleteAccountPage() {
  const href =
    `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Investo account deletion request")}` +
    `&body=${encodeURIComponent("Please delete my Investo account and its data.\nAccount email: ")}`;

  return (
    <main className="mx-auto max-w-xl space-y-4 p-6">
      <h1 className="text-2xl font-bold">Delete your Investo account</h1>
      <p>Send us a request from the email address registered on your account. You do not need the app installed.</p>
      <p>
        <a className="font-semibold underline" href={href}>Request account deletion</a>
        {" "}or write to {SUPPORT_EMAIL}.
      </p>
      <p>
        After we verify your identity, we delete your account and the data linked to it. Records that the law
        requires us to keep, such as financial transaction records, are retained only for the required period.
      </p>
    </main>
  );
}