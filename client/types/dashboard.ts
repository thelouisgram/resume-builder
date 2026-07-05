
// Base Types
export interface PersonalInfo {
  full_name: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  profession: string;
  image: string 
}

export interface Experience {
  company: string;
  position: string;
  start_date: string; 
  end_date: string; 
  description: string;
  is_current: boolean;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  graduation_date: string; // Format: "YYYY-MM"
  gpa: string; // Can be empty string
}

export interface Project {
  name: string;
  type: string;
  description: string;
}

export interface CustomSection {
  id: string;
  title: string;
  content: string;
}

// Main Resume Type
export interface Resume {
  _id: string;
  userId: string;
  title: string;
  public: boolean;
  personal_info: PersonalInfo;
  professional_summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  project: Project[];
  custom_sections: CustomSection[];
  template: string;
  accent_color: string;
  updatedAt: string; // ISO 8601 date string
  createdAt: string; // ISO 8601 date string
}

// Array type for multiple resumes
export type ResumeData = Resume[];

export interface ResumeTemplateProps {
  data: Resume;
  accentColor: string;
}