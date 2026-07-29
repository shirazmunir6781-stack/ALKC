import { CmsShell } from "@/components/cms/CmsShell";
import { SendQuoteForm } from "@/components/cms/SendQuoteForm";

export const metadata = {
  title: "Send Quote | ALKC CMS",
  robots: { index: false, follow: false },
};

export default function SendQuotePage() {
  return (
    <CmsShell
      title="Send quote"
      description="Send a professional ALKC quotation email with your quote PDF attached."
    >
      <div className="mb-6 rounded-[18px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.04)] px-4 py-3 text-sm leading-6 text-[rgba(26,26,26,0.74)]">
        Attach the finished quote as a PDF. The client receives a branded email with the quotation PDF attached for
        download.
      </div>
      <SendQuoteForm />
    </CmsShell>
  );
}
