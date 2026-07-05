import { CustomSection } from "@/types/dashboard";
import { Plus, Trash2 } from "lucide-react";
import React from "react";

interface CustomSectionFormProps {
  data: CustomSection[];
  onChange: (sections: CustomSection[]) => void;
}

const CustomSectionForm: React.FC<CustomSectionFormProps> = ({
  data,
  onChange,
}) => {
  const addSection = () => {
    onChange([
      ...data,
      {
        id: `section-${Date.now()}`,
        title: "New Section",
        content: "",
      },
    ]);
  };

  const updateSection = (
    index: number,
    field: keyof CustomSection,
    value: string
  ) => {
    const updated = data.map((section, i) =>
      i === index ? { ...section, [field]: value } : section
    );
    onChange(updated);
  };

  const removeSection = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Custom Sections
          </h3>
          <p className="text-sm text-gray-600">
            Add extra sections like certifications, languages, or awards.
          </p>
        </div>
        <button
          type="button"
          onClick={addSection}
          className="flex items-center gap-1 px-3 py-1.5 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
        >
          <Plus className="size-4" />
          Add section
        </button>
      </div>

      {data.length === 0 ? (
        <p className="text-sm text-gray-500 text-center py-8 border border-dashed border-gray-200 rounded-lg">
          No custom sections yet. Click &quot;Add section&quot; to create one.
        </p>
      ) : (
        data.map((section, index) => (
          <div
            key={section.id}
            className="p-4 border border-gray-200 rounded-lg space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <input
                type="text"
                value={section.title}
                onChange={(e) => updateSection(index, "title", e.target.value)}
                placeholder="Section title"
                className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
              <button
                type="button"
                onClick={() => removeSection(index)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
            <textarea
              rows={5}
              value={section.content}
              onChange={(e) => updateSection(index, "content", e.target.value)}
              placeholder="Section content..."
              className="w-full text-sm p-3 border border-gray-200 rounded-lg focus:ring focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
            />
          </div>
        ))
      )}
    </div>
  );
};

export default CustomSectionForm;
