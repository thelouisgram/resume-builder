"use client";
import { useParams, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Resume } from "@/types/dashboard";
import ResumePreview from "@/components/dashboard/ResumePreview";
import Loader from "@/components/dashboard/Loader";
import { ArrowLeftIcon, Download, Printer } from "lucide-react";
import Link from "next/link";
import { getResumeById } from "@/lib/storage";
import { downloadResumePdf } from "@/lib/download";

const PreviewContent = () => {
  const { resumeId } = useParams();
  const searchParams = useSearchParams();
  const id = Array.isArray(resumeId) ? resumeId[0] : resumeId;

  const [isLoading, setIsLoading] = useState(true);
  const [resumeData, setResumeData] = useState<Resume | null>(null);

  useEffect(() => {
    if (!id) return;

    const resume = getResumeById(id);
    if (resume) {
      setResumeData({
        ...resume,
        custom_sections: resume.custom_sections ?? [],
      });
      document.title = resume.title;
    } else {
      setResumeData(null);
    }
    setIsLoading(false);
  }, [id]);

  useEffect(() => {
    if (searchParams.get("download") === "1" && resumeData && !isLoading) {
      const timer = setTimeout(() => downloadResumePdf(), 600);
      return () => clearTimeout(timer);
    }
  }, [searchParams, resumeData, isLoading]);

  if (isLoading) return <Loader />;

  if (!resumeData) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <p className="text-6xl text-center text-slate-400 font-medium">
          Resume not found
        </p>
        <Link
          href="/app"
          className="flex items-center justify-center mt-6 bg-green-500 hover:bg-green-600 text-white rounded-full px-6 h-9 m-1 ring-offset-1 ring-1 ring-green-400 transition-colors"
        >
          <ArrowLeftIcon className="size-4 mr-2" />
          Go to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-100 min-h-screen">
      <div className="print:hidden sticky top-0 z-20 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link
            href={`/app/builder/${id}`}
            className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
          >
            <ArrowLeftIcon className="size-4" />
            Back to editor
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={downloadResumePdf}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="size-4" />
              Download PDF
            </button>
            <button
              onClick={downloadResumePdf}
              className="flex items-center gap-2 px-4 py-2 text-sm border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <Printer className="size-4" />
              Print
            </button>
          </div>
        </div>
        <p className="text-center text-xs text-slate-500 pb-2 print:hidden">
          Use &quot;Save as PDF&quot; in the print dialog to download your resume.
        </p>
      </div>

      <div className="max-w-3xl mx-auto py-10 print:py-0">
        <ResumePreview
          data={resumeData}
          template={resumeData.template}
          accentColor={resumeData.accent_color}
          classes="py-4 bg-white"
        />
      </div>
    </div>
  );
};

export default PreviewContent;
