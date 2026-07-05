"use client";
import React, { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Resume, Experience, Project, Education } from "@/types/dashboard";
import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Download,
  EyeIcon,
  EyeOff,
  FileText,
  Folder,
  GraduationCap,
  Layers,
  Share2Icon,
  User,
  Wrench,
} from "lucide-react";
import PersonalInfoForm from "@/components/dashboard/PersonalInfoForm";
import ResumePreview from "@/components/dashboard/ResumePreview";
import TemplateSelector from "@/components/dashboard/TemplateSelector";
import ColorPicker from "@/components/dashboard/ColorPicker";
import ProfessionalSummaryForm from "@/components/dashboard/ProfessionalSummaryForm";
import ExperienceForm from "@/components/dashboard/ExperienceForm";
import ProjectForm from "@/components/dashboard/ProjectForm";
import EducationForm from "@/components/dashboard/EducationForm";
import SkillsForm from "@/components/dashboard/SkillsForm";
import CustomSectionForm from "@/components/dashboard/CustomSectionForm";
import { getResumeById, saveResume } from "@/lib/storage";

const Page = () => {
  const { resumeId } = useParams();
  const router = useRouter();
  const id = Array.isArray(resumeId) ? resumeId[0] : resumeId;

  const [resumeData, setResumeData] = useState<Resume | null>(null);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [removeBackground, setRemoveBackground] = useState(false);
  const [saved, setSaved] = useState(false);

  const sections = [
    { id: "personal", title: "Personal Info", icon: User },
    { id: "summary", title: "Summary", icon: FileText },
    { id: "experience", title: "Experience", icon: Briefcase },
    { id: "education", title: "Education", icon: GraduationCap },
    { id: "projects", title: "Projects", icon: Folder },
    { id: "skills", title: "Skills", icon: Wrench },
    { id: "custom", title: "Custom Sections", icon: Layers },
  ];

  const activeSection = sections[activeSectionIndex];

  useEffect(() => {
    if (!id) return;
    const resume = getResumeById(id);
    if (resume) {
      setResumeData({
        ...resume,
        custom_sections: resume.custom_sections ?? [],
      });
      document.title = resume.title;
    }
  }, [id]);

  const persist = useCallback(
    (data: Resume) => {
      saveResume(data);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    },
    []
  );

  useEffect(() => {
    if (!resumeData) return;
    const timer = setTimeout(() => persist(resumeData), 500);
    return () => clearTimeout(timer);
  }, [resumeData, persist]);

  type ObjectKeys<T> = {
    [K in keyof T]: T[K] extends object ? K : never;
  }[keyof T];

  const handleChange = <T extends ObjectKeys<Resume>>(
    section: T,
    field: keyof Resume[T],
    value: string | File
  ) => {
    setResumeData((prev) =>
      prev
        ? {
            ...prev,
            [section]: {
              ...(prev[section] as object),
              [field]: value,
            },
          }
        : prev
    );
  };

  const changeResumeVisibility = () => {
    setResumeData((prev) =>
      prev ? { ...prev, public: !prev.public } : prev
    );
  };

  const handleShare = () => {
    const resumeUrl = `${window.location.origin}/preview/${id}`;
    if (navigator.share) {
      navigator.share({ url: resumeUrl, text: "My Resume" });
    } else {
      navigator.clipboard.writeText(resumeUrl);
      alert("Preview link copied to clipboard");
    }
  };

  const downloadResume = () => {
    router.push(`/preview/${id}?download=1`);
  };

  if (!resumeData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-xl text-slate-500">Resume not found</p>
        <Link
          href="/app"
          className="text-green-600 hover:underline flex items-center gap-2"
        >
          <ArrowLeft className="size-4" /> Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
        <Link
          href="/app"
          className="inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="size-4" /> Back to Dashboard
        </Link>
        {saved && (
          <span className="text-sm text-green-600">Saved to browser</span>
        )}
      </div>
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="relative lg:col-span-5 rounded-lg overflow-hidden">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 pt-1">
              <hr className="absolute top-0 left-0 right-0 border-2 border-gray-200" />
              <hr
                className="absolute top-0 left-0 h-1 bg-linear-to-r from-green-500 to-green-600 border-none transition-all duration-300"
                style={{
                  width: `${(activeSectionIndex / (sections.length - 1)) * 100}%`,
                }}
              />

              <div className="flex justify-between items-center mb-6 border-b border-gray-300 py-1">
                <div className="flex items-center gap-2">
                  <TemplateSelector
                    selectedTemplate={resumeData.template}
                    onChange={(template) => {
                      setResumeData((prev) =>
                        prev ? { ...prev, template } : prev
                      );
                    }}
                  />
                  <ColorPicker
                    selectedColor={resumeData.accent_color}
                    onChange={(accent_color) => {
                      setResumeData((prev) =>
                        prev ? { ...prev, accent_color } : prev
                      );
                    }}
                  />
                </div>
                <div className="flex items-center">
                  {activeSectionIndex > 0 && (
                    <button
                      onClick={() =>
                        setActiveSectionIndex((prev) => Math.max(prev - 1, 0))
                      }
                      className="flex items-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all"
                    >
                      <ChevronLeft className="size-4" /> Previous
                    </button>
                  )}
                  {activeSectionIndex < sections.length - 1 && (
                    <button
                      onClick={() =>
                        setActiveSectionIndex((prev) =>
                          Math.min(prev + 1, sections.length - 1)
                        )
                      }
                      className="flex items-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all"
                    >
                      Next
                      <ChevronRight className="size-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mb-6">
                {sections.map((section, index) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSectionIndex(index)}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-md transition-colors ${
                        activeSectionIndex === index
                          ? "bg-green-100 text-green-700"
                          : "text-gray-500 hover:bg-gray-50"
                      }`}
                    >
                      <Icon className="size-3.5" />
                      {section.title}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-6">
                {activeSection.id === "personal" && (
                  <PersonalInfoForm
                    data={resumeData.personal_info}
                    onChange={(field, value) =>
                      handleChange("personal_info", field, value)
                    }
                    removeBackground={removeBackground}
                    setRemoveBackground={setRemoveBackground}
                  />
                )}
                {activeSection.id === "summary" && (
                  <ProfessionalSummaryForm
                    data={resumeData.professional_summary}
                    onChange={(value: string) =>
                      setResumeData((prev) =>
                        prev ? { ...prev, professional_summary: value } : prev
                      )
                    }
                  />
                )}
                {activeSection.id === "experience" && (
                  <ExperienceForm
                    data={resumeData.experience}
                    onChange={(value: Experience[]) =>
                      setResumeData((prev) =>
                        prev ? { ...prev, experience: value } : prev
                      )
                    }
                  />
                )}
                {activeSection.id === "education" && (
                  <EducationForm
                    data={resumeData.education}
                    onChange={(value: Education[]) =>
                      setResumeData((prev) =>
                        prev ? { ...prev, education: value } : prev
                      )
                    }
                  />
                )}
                {activeSection.id === "projects" && (
                  <ProjectForm
                    data={resumeData.project}
                    onChange={(value: Project[]) =>
                      setResumeData((prev) =>
                        prev ? { ...prev, project: value } : prev
                      )
                    }
                  />
                )}
                {activeSection.id === "skills" && (
                  <SkillsForm
                    data={resumeData.skills}
                    onChange={(value: string[]) =>
                      setResumeData((prev) =>
                        prev ? { ...prev, skills: value } : prev
                      )
                    }
                  />
                )}
                {activeSection.id === "custom" && (
                  <CustomSectionForm
                    data={resumeData.custom_sections ?? []}
                    onChange={(custom_sections) =>
                      setResumeData((prev) =>
                        prev ? { ...prev, custom_sections } : prev
                      )
                    }
                  />
                )}
              </div>

              <button
                onClick={() => persist(resumeData)}
                className="bg-linear-to-br from-green-100 to-green-200 ring-green-300 text-green-600 ring hover:ring-green-400 rounded-md transition-all px-6 py-2 mt-6 text-sm"
              >
                Save changes
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 max-lg:mt-6">
            <div className="w-full relative">
              <div className="absolute bottom-3 right-0 left-0 flex items-center justify-end gap-2 z-10">
                {resumeData.public && (
                  <button
                    onClick={handleShare}
                    className="flex items-center p-2 px-4 gap-2 text-xs bg-linear-to-br text-blue-600 rounded-lg ring-blue-300 hover:ring transition-colors from-blue-100 to-blue-200"
                  >
                    <Share2Icon className="size-4" /> Share
                  </button>
                )}
                <button
                  onClick={changeResumeVisibility}
                  className="flex items-center p-2 px-4 gap-2 text-xs bg-linear-to-br text-purple-600 rounded-lg ring-purple-300 hover:ring transition-colors from-purple-100 to-purple-200"
                >
                  {resumeData.public ? (
                    <EyeIcon className="size-4" />
                  ) : (
                    <EyeOff className="size-4" />
                  )}
                  {resumeData.public ? "Public" : "Private"}
                </button>
                <button
                  onClick={downloadResume}
                  className="flex items-center p-2 px-4 gap-2 text-xs bg-linear-to-br text-green-600 rounded-lg ring-green-300 hover:ring transition-colors from-green-100 to-green-200"
                >
                  <Download className="size-4" />
                  Download PDF
                </button>
              </div>
            </div>
            <ResumePreview
              data={resumeData}
              accentColor={resumeData.accent_color}
              template={resumeData.template}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
