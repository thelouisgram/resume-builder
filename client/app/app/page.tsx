"use client";
import {
  Download,
  FilePenLineIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  XIcon,
} from "lucide-react";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Resume, ResumeData } from "@/types/dashboard";
import {
  createEmptyResume,
  deleteResume,
  downloadResumeJson,
  getAllResumes,
  saveResume,
} from "@/lib/storage";

type ModalType = "create" | "edit" | null;

interface ModalState {
  type: ModalType;
  resumeId?: string;
}

const RESUME_COLORS = ["#9333EA", "#d97706", "#dc2626", "#0284c7", "#16a34a"] as const;

const Page = () => {
  const router = useRouter();
  const [allResumes, setAllResumes] = useState<ResumeData>([]);
  const [modalState, setModalState] = useState<ModalState>({ type: null });
  const [title, setTitle] = useState("");

  const refreshResumes = useCallback(() => {
    setAllResumes(getAllResumes());
  }, []);

  useEffect(() => {
    refreshResumes();
  }, [refreshResumes]);

  const openModal = useCallback(
    (type: ModalType, resumeId?: string) => {
      setModalState({ type, resumeId });
      if (type === "edit" && resumeId) {
        const resume = allResumes.find((r) => r._id === resumeId);
        if (resume) setTitle(resume.title);
      }
    },
    [allResumes]
  );

  const closeModal = useCallback(() => {
    setModalState({ type: null });
    setTitle("");
  }, []);

  const createResume = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const resume = createEmptyResume(title);
      saveResume(resume);
      refreshResumes();
      closeModal();
      router.push(`/app/builder/${resume._id}`);
    },
    [title, router, closeModal, refreshResumes]
  );

  const editResumeTitle = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!modalState.resumeId) return;

      const existing = allResumes.find((r) => r._id === modalState.resumeId);
      if (existing) {
        saveResume({ ...existing, title });
        refreshResumes();
      }
      closeModal();
    },
    [modalState.resumeId, title, allResumes, closeModal, refreshResumes]
  );

  const handleDeleteResume = useCallback(
    (resumeId: string) => {
      if (!window.confirm("Are you sure you want to delete this resume?")) return;
      deleteResume(resumeId);
      refreshResumes();
    },
    [refreshResumes]
  );

  const navigateToResume = useCallback(
    (resumeId: string) => {
      router.push(`/app/builder/${resumeId}`);
    },
    [router]
  );

  const { showCreateModal, showEditModal } = useMemo(
    () => ({
      showCreateModal: modalState.type === "create",
      showEditModal: modalState.type === "edit",
    }),
    [modalState.type]
  );

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-medium mb-2 bg-gradient-to-r from-slate-600 to-slate-700 bg-clip-text text-transparent">
          My Resumes
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          All resumes are saved locally in your browser.
        </p>

        <button
          onClick={() => openModal("create")}
          className="w-full sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 group hover:border-indigo-500 duration-300 cursor-pointer bg-white"
        >
          <PlusIcon className="size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-indigo-300 to-indigo-500 text-white rounded-full" />
          <p className="text-sm group-hover:text-indigo-600 transition-all duration-300">
            Create Resume
          </p>
        </button>

        <hr className="border-slate-300 my-6 sm:w-[305px]" />

        {allResumes.length === 0 ? (
          <p className="text-slate-500 text-sm">
            No resumes yet. Create your first one above.
          </p>
        ) : (
          <div className="flex flex-wrap gap-4">
            {allResumes.map((resume, index) => {
              const baseColor = RESUME_COLORS[index % RESUME_COLORS.length];
              return (
                <ResumeCard
                  key={resume._id}
                  resume={resume}
                  color={baseColor}
                  onClick={() => navigateToResume(resume._id)}
                  onEdit={() => openModal("edit", resume._id)}
                  onDelete={() => handleDeleteResume(resume._id)}
                  onDownload={() => downloadResumeJson(resume)}
                />
              );
            })}
          </div>
        )}

        {showCreateModal && (
          <Modal
            title="Create a Resume"
            onClose={closeModal}
            onSubmit={createResume}
            inputValue={title}
            onInputChange={setTitle}
            buttonText="Create Resume"
          />
        )}

        {showEditModal && (
          <Modal
            title="Edit Resume Title"
            onClose={closeModal}
            onSubmit={editResumeTitle}
            inputValue={title}
            onInputChange={setTitle}
            buttonText="Save Changes"
          />
        )}
      </div>
    </div>
  );
};

interface ResumeCardProps {
  resume: Resume;
  color: string;
  onClick: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onDownload: () => void;
}

const ResumeCard: React.FC<ResumeCardProps> = ({
  resume,
  color,
  onClick,
  onEdit,
  onDelete,
  onDownload,
}) => (
  <button
    onClick={onClick}
    className="relative w-full sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 border group hover:shadow-lg transition-all duration-300 cursor-pointer"
    style={{
      background: `linear-gradient(135deg, ${color}10, ${color}40)`,
      borderColor: `${color}40`,
    }}
  >
    <FilePenLineIcon
      className="size-7 group-hover:scale-105 transition-all"
      style={{ color }}
    />
    <p
      className="text-sm group-hover:scale-105 transition-all px-2 text-center"
      style={{ color }}
    >
      {resume.title}
    </p>
    <p
      className="absolute bottom-1 text-[11px] transition-all px-2 text-center"
      style={{ color: `${color}90` }}
    >
      Updated {new Date(resume.updatedAt).toLocaleDateString()}
    </p>
    <div
      onClick={(e) => e.stopPropagation()}
      className="absolute top-1 right-1 group-hover:flex items-center hidden"
    >
      <Download
        onClick={onDownload}
        className="size-7 p-1.5 hover:bg-white/50 text-slate-500 transition-colors rounded cursor-pointer"
      />
      <TrashIcon
        onClick={onDelete}
        className="size-7 p-1.5 hover:bg-white/50 text-slate-500 transition-colors rounded cursor-pointer"
      />
      <PencilIcon
        onClick={onEdit}
        className="size-7 p-1.5 hover:bg-white/50 text-slate-500 transition-colors rounded cursor-pointer"
      />
    </div>
  </button>
);

interface ModalProps {
  title: string;
  onClose: () => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  inputValue: string;
  onInputChange: (value: string) => void;
  buttonText: string;
}

const Modal: React.FC<ModalProps> = ({
  title,
  onClose,
  onSubmit,
  inputValue,
  onInputChange,
  buttonText,
}) => (
  <form
    onSubmit={onSubmit}
    onClick={onClose}
    className="fixed inset-0 bg-black/70 backdrop-blur z-10 flex items-center justify-center"
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6"
    >
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <input
        onChange={(e) => onInputChange(e.target.value)}
        value={inputValue}
        type="text"
        placeholder="Enter resume title"
        className="w-full px-4 py-2 mb-4 border border-slate-300 rounded focus:outline-none focus:border-green-600"
        required
        autoFocus
      />
      <button className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors">
        {buttonText}
      </button>
      <XIcon
        className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
        onClick={onClose}
      />
    </div>
  </form>
);

export default Page;
