import React from "react";
import { CustomSection } from "@/types/dashboard";

interface CustomSectionsBlockProps {
  sections: CustomSection[];
  accentColor: string;
  titleClassName?: string;
  contentClassName?: string;
}

const CustomSectionsBlock: React.FC<CustomSectionsBlockProps> = ({
  sections,
  accentColor,
  titleClassName = "text-xl font-semibold mb-3",
  contentClassName = "text-gray-700 leading-relaxed whitespace-pre-line",
}) => {
  if (!sections?.length) return null;

  return (
    <>
      {sections.map((section) => (
        <section key={section.id} className="mb-6">
          <h2 className={titleClassName} style={{ color: accentColor }}>
            {section.title.toUpperCase()}
          </h2>
          <div className={contentClassName}>{section.content}</div>
        </section>
      ))}
    </>
  );
};

export default CustomSectionsBlock;
