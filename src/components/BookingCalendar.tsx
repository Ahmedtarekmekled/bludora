import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

const namespace = "project-call";
const config = { theme: "light", layout: "month_view" } as const;

export default function BookingCalendar({ calLink }: { calLink: string }) {
  useEffect(() => {
    void getCalApi({ namespace }).then(cal => {
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: { light: { "--cal-brand": "#346cff" }, dark: {} },
      });
    });
  }, []);

  return <Cal namespace={namespace} calLink={calLink} config={config}
    className="min-h-[480px] w-full" aria-label="Available times for a 15-minute project call" />;
}
