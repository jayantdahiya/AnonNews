import { notFound } from "next/navigation";

import { DesignSystemDemo } from "./design-system-demo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function DesignSystemPage() {
  const enabledInProd = process.env.NEXT_PUBLIC_ENABLE_DESIGN_SYSTEM === "true";

  if (process.env.NODE_ENV === "production" && !enabledInProd) {
    notFound();
  }

  return <DesignSystemDemo />;
}
