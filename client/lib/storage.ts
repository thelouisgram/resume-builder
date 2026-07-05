import { Resume, ResumeData } from "@/types/dashboard";

const STORAGE_KEY = "resume-builder-data";

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function getAllResumes(): ResumeData {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ResumeData;
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAllResumes(resumes: ResumeData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resumes));
}

export function getResumeById(id: string): Resume | null {
  return getAllResumes().find((r) => r._id === id) ?? null;
}

export function saveResume(resume: Resume): void {
  const resumes = getAllResumes();
  const index = resumes.findIndex((r) => r._id === resume._id);
  const updated = {
    ...resume,
    updatedAt: new Date().toISOString(),
  };

  if (index >= 0) {
    resumes[index] = updated;
  } else {
    resumes.push(updated);
  }

  saveAllResumes(resumes);
}

export function deleteResume(id: string): void {
  saveAllResumes(getAllResumes().filter((r) => r._id !== id));
}

export function createEmptyResume(title: string): Resume {
  const now = new Date().toISOString();
  return {
    _id: generateId(),
    userId: "local",
    title,
    public: false,
    personal_info: {
      full_name: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      website: "",
      profession: "",
      image: "",
    },
    professional_summary: "",
    skills: [],
    experience: [],
    education: [],
    project: [],
    custom_sections: [],
    template: "classic",
    accent_color: "#3B8256",
    updatedAt: now,
    createdAt: now,
  };
}

export function downloadResumeJson(resume: Resume): void {
  const blob = new Blob([JSON.stringify(resume, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${resume.title.replace(/\s+/g, "-").toLowerCase() || "resume"}.json`;
  link.click();
  URL.revokeObjectURL(url);
}
