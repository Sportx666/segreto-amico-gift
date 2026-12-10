import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";
import { useI18n } from "@/i18n";
import { InviteShareButtons } from "@/components/InviteShareButtons";

interface InviteGroupDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  joinCode: string;
  eventName: string;
  budget?: number | null;
  date?: string | null;
}

/** Shown right after an organiser creates an event: push them to invite the group on WhatsApp. */
export const InviteGroupDialog = ({ open, onOpenChange, joinCode, eventName, budget, date }: InviteGroupDialogProps) => {
  const { t } = useI18n();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="mx-0 w-[calc(100vw-2rem)] max-w-md grid-cols-[minmax(0,1fr)]">
        <DialogHeader className="items-center text-center sm:text-center">
          <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <Users className="h-7 w-7 text-primary" />
          </div>
          <DialogTitle className="text-2xl">{t("invite_prompt.title")}</DialogTitle>
          <DialogDescription>{t("invite_prompt.description")}</DialogDescription>
        </DialogHeader>

        <InviteShareButtons
          joinCode={joinCode}
          eventName={eventName}
          budget={budget}
          date={date}
          source="post_create_modal"
          showLink
        />

        <Button type="button" variant="ghost" className="w-full text-muted-foreground" onClick={() => onOpenChange(false)}>
          {t("invite_prompt.skip")}
        </Button>
      </DialogContent>
    </Dialog>
  );
};
