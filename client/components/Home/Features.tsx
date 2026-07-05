"use client";
import React from "react";
import { Edit3, Download, Layers, LayoutTemplate } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Edit3,
      title: "Full section editing",
      description:
        "Edit personal info, experience, education, skills, and add custom sections like certifications or languages.",
      color: "green",
    },
    {
      icon: LayoutTemplate,
      title: "Professional templates",
      description:
        "Choose from classic, modern, minimal, and photo layouts. Pick an accent color that fits your style.",
      color: "blue",
    },
    {
      icon: Layers,
      title: "Custom sections",
      description:
        "Add any extra section you need — awards, volunteer work, publications — with your own title and content.",
      color: "violet",
    },
    {
      icon: Download,
      title: "One-click PDF export",
      description:
        "Download or print your finished resume as a PDF directly from the browser. No server uploads needed.",
      color: "orange",
    },
  ];

  const colorMap: Record<string, string> = {
    green: "bg-green-100 text-green-700 border-green-200",
    blue: "bg-blue-100 text-blue-700 border-blue-200",
    violet: "bg-violet-100 text-violet-700 border-violet-200",
    orange: "bg-orange-100 text-orange-700 border-orange-200",
  };

  return (
    <section id="features" className="py-20 px-4 md:px-16 scroll-mt-12 bg-slate-50">
      <div className="max-w-5xl mx-auto text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-semibold text-slate-800">
          Everything you need to build a great resume
        </h2>
        <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
          A simple, focused editor with live preview. Your resumes are stored
          locally — no sign-up, no cloud, no tracking.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {features.map(({ icon: Icon, title, description, color }) => (
          <div
            key={title}
            className={`p-6 rounded-2xl border bg-white ${colorMap[color]}`}
          >
            <div className="size-10 rounded-lg bg-white flex items-center justify-center mb-4 shadow-sm">
              <Icon className="size-5" />
            </div>
            <h3 className="font-semibold text-slate-800 mb-2">{title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
