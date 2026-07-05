import { Suspense } from "react";
import PreviewContent from "./PreviewContent";
import Loader from "@/components/dashboard/Loader";

export default function Page() {
  return (
    <Suspense fallback={<Loader />}>
      <PreviewContent />
    </Suspense>
  );
}
