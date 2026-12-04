import type { Metadata } from "next";

import { SiteExperience } from "@/components/SiteExperience";
import { SiteConfigProvider } from "@/lib/config/context";
import { DEMO_CONFIG } from "@/lib/config/demo";

/**
 * The live example, rendered from DEMO_CONFIG: the default story with real
 * photos and a real song. New drafts still start from DEFAULT_CONFIG.
 */
export const metadata: Metadata = {
  title: "Exemplo — Happyday",
  description: "Veja como fica um site pronto antes de montar o seu.",
};

export default function DemoPage() {
  return (
    <SiteConfigProvider config={DEMO_CONFIG}>
      <SiteExperience />
    </SiteConfigProvider>
  );
}
