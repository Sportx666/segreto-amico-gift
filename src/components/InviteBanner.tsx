import { Card, CardContent } from "@/components/ui/card";
import { UserPlus } from "lucide-react";
import { useI18n } from "@/i18n";
import { InviteShareButtons } from "@/components/InviteShareButtons";

interface InviteBannerProps {
  joinCode: string;
  eventName: string;
  budget?: number | null;
  date?: string | null;
}

/**
 * Persistent (not dismissible) nudge shown to the organiser while they are the
 * only member of an event whose draw has not been done yet.
 */
export const InviteBanner = ({ joinCode, eventName, budget, date }: InviteBannerProps) => {
  const { t } = useI18n();

  return (
    <Card className="mb-6 border-[#25D366]/40 bg-[#25D366]/10" role="status" data-testid="invite-banner">
      <CardContent className="space-y-4 p-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366]/20">
            <UserPlus className="h-5 w-5 text-[#128C7E]" />
          </div>
          <div className="space-y-1">
            <h2 className="font-semibold leading-tight">{t("invite_prompt.banner_title")}</h2>
            <p className="text-sm text-muted-foreground">{t("invite_prompt.banner_description")}</p>
          </div>
        </div>
        <InviteShareButtons joinCode={joinCode} eventName={eventName} budget={budget} date={date} source="banner" />
      </CardContent>
    </Card>
  );
};
