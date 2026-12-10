import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "@/i18n";
import { trackGoal, GOALS } from "@/lib/analytics";
import { buildInviteMessage, buildJoinUrl, buildWhatsAppUrl } from "@/lib/invite";
import { copyToClipboard } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export type InviteSource = "post_create_modal" | "banner";

interface InviteShareButtonsProps {
  joinCode: string;
  eventName: string;
  budget?: number | null;
  date?: string | null;
  source: InviteSource;
  /** Show the invite link above the buttons (used in the modal). */
  showLink?: boolean;
}

/**
 * Big WhatsApp invite button + copy-link button, shared by the post-creation
 * modal and the "you're alone in this event" banner.
 */
export const InviteShareButtons = ({
  joinCode,
  eventName,
  budget,
  date,
  source,
  showLink = false,
}: InviteShareButtonsProps) => {
  const { t, language } = useI18n();
  const [copied, setCopied] = useState(false);

  const joinUrl = buildJoinUrl(joinCode);
  const message = buildInviteMessage({
    template: t("invite_prompt.whatsapp_message"),
    budgetTemplate: t("invite_prompt.whatsapp_budget"),
    dateTemplate: t("invite_prompt.whatsapp_date"),
    name: eventName,
    url: joinUrl,
    budget,
    date,
    locale: language === "en" ? "en-GB" : "it-IT",
  });
  const whatsappUrl = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    const ok = await copyToClipboard(joinUrl);
    if (ok) {
      setCopied(true);
      toast.success(t("invite_prompt.copied"));
      setTimeout(() => setCopied(false), 2000);
      trackGoal(GOALS.inviteShared, { method: "copy", source });
    } else {
      toast.error(t("invite_prompt.copy_failed"));
    }
  };

  return (
    <div className="space-y-3">
      {showLink && (
        <div className="rounded-md border bg-muted/50 px-3 py-2">
          <p className="text-xs text-muted-foreground">{t("invite_prompt.link_label")}</p>
          <code className="block truncate text-sm">{joinUrl}</code>
        </div>
      )}

      <Button
        asChild
        size="lg"
        className="h-14 w-full gap-2 bg-[#25D366] text-base font-semibold text-white shadow-md hover:bg-[#1ebe5a]"
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGoal(GOALS.inviteShared, { method: "whatsapp", source })}
        >
          <WhatsAppIcon className="h-6 w-6" />
          {t("invite_prompt.whatsapp_button")}
        </a>
      </Button>

      <Button type="button" variant="outline" size="lg" className="h-12 w-full gap-2" onClick={handleCopy}>
        {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
        {t("invite_prompt.copy_button")}
      </Button>
    </div>
  );
};
