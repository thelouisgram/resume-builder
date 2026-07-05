import Link from "next/link";
import React from "react";
import { ArrowRight, Download, Edit3, Eye } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Edit3,
      step: "1",
      title: "Fill in your details",
      description: "Add your experience, education, skills, and any custom sections.",
    },
    {
      icon: Eye,
      step: "2",
      title: "Preview live",
      description: "See changes instantly as you type. Switch templates and colors anytime.",
    },
    {
      icon: Download,
      step: "3",
      title: "Download PDF",
      description: "Export a print-ready PDF and save it or share it with employers.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 md:px-16 scroll-mt-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-800">
            Three steps to a finished resume
          </h2>
          <p className="text-slate-500 mt-4">
            No complicated setup. Open the editor and start writing.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-14">
          {steps.map(({ icon: Icon, step, title, description }) => (
            <div key={step} className="text-center">
              <div className="size-14 mx-auto rounded-2xl bg-green-100 text-green-700 flex items-center justify-center mb-4">
                <Icon className="size-6" />
              </div>
              <span className="text-xs font-medium text-green-600 uppercase tracking-wider">
                Step {step}
              </span>
              <h3 className="font-semibold text-slate-800 mt-1 mb-2">{title}</h3>
              <p className="text-sm text-slate-500">{description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/app"
            className="inline-flex items-center gap-2 px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-full transition-colors font-medium"
          >
            Get started free
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
