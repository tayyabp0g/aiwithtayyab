"use client";

import { useState } from "react";
import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";

type Provider =
  | "Google"
  | "Coursera"
  | "Anthropic"
  | "DigiSkill"
  | "Experience";

type CertificateEntry = {
  title: string;
  provider: Provider;
  path: string;
};

const getPreviewPath = (pdfPath: string) => {
  const fileName = pdfPath.split("/").pop()?.replace(/\.pdf$/i, "") ?? "";
  return `/images/certificates/${fileName}.png`;
};

const certificateEntries: CertificateEntry[] = [
  { title: "Google Data Analytics", provider: "Google", path: "/Certificates/Coursera/Google_Data_Analytics.pdf" },
  { title: "IT Technical Support Fundamentals", provider: "Google", path: "/Certificates/Coursera/IT Technical Support Fundamentals.pdf" },
  { title: "System Administration and IT Infrastructure Services", provider: "Google", path: "/Certificates/Coursera/System Administration and IT Infrastructure Services.pdf" },
  { title: "The Bits and Bytes of Computer Networking", provider: "Google", path: "/Certificates/Coursera/The Bits and Bytes of Computer Networking.pdf" },
  { title: "Foundation of Security", provider: "Google", path: "/Certificates/Coursera/Foundation_of_Security.pdf" },
  { title: "Troubleshooting and Debugging", provider: "Google", path: "/Certificates/Coursera/TroubleShooting_Debugging.pdf" },
  { title: "Connect and Protect: Networks and Network Security", provider: "Google", path: "/Certificates/Coursera/Connect and  protect  Netwros and Network Security.pdf" },
  { title: "AI Fundamentals", provider: "Coursera", path: "/Certificates/Coursera/AI Fundamentals.pdf" },
  { title: "AI for Data Analysis", provider: "Coursera", path: "/Certificates/Coursera/AI for Data Analysis.pdf" },
  { title: "Accelerate Your Job Search with AI", provider: "Coursera", path: "/Certificates/Coursera/Accelerate Your Job Search with AI.pdf" },
  { title: "Automating Real-World Tasks with Python", provider: "Coursera", path: "/Certificates/Coursera/Automating Real-World Tasks with Python.pdf" },
  { title: "Foundation of Data Science", provider: "Coursera", path: "/Certificates/Coursera/Foundation_Of_Data_Sciences.pdf" },
  { title: "Frontend Web Development", provider: "Coursera", path: "/Certificates/Coursera/frontendwebdevelopment.pdf" },
  { title: "Introduction to Data Analysis", provider: "Coursera", path: "/Certificates/Coursera/Introduction_To_Data_Analysis.pdf" },
  { title: "The Nuts and Bolts of Machine Learning", provider: "Coursera", path: "/Certificates/Coursera/The Nuts and Bolts of Machine Learning.pdf" },
  { title: "AI Capabilities & Limitations", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Al Capabilities Limitations.pdf" },
  { title: "AI Fluency Framework & Foundations", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Al Fluency Framework & Foundations.pdf" },
  { title: "AI Fluency for Builders", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Al Fluency for Builders.pdf" },
  { title: "AI Fluency for Small Businesses", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Al Fluency for Small Businesses.pdf" },
  { title: "AI Fluency for Educators", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Al Fluency for educators.pdf" },
  { title: "AI Fluency for Nonprofits", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Al Fluency for nonprofits.pdf" },
  { title: "AI Fluency for Students", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Al Fluency for students.pdf" },
  { title: "Building with the Claude API", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Building with the Claude API.pdf" },
  { title: "Claude 101", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Claude 101.pdf" },
  { title: "Claude Code 101", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Claude Code 101.pdf" },
  { title: "Claude Code in Action", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Claude Code in Action.pdf" },
  { title: "Claude Platform 101", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Claude Platform 101.pdf" },
  { title: "Claude on Google Cloud", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Claude on Google Cloud.pdf" },
  { title: "Claude with Amazon Bedrock", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Claude with Amazon Bedrock.pdf" },
  { title: "Introduction to Claude Cowork", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Introduction to Claude Cowork.pdf" },
  { title: "Introduction to Model Context Protocol", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Introduction to Model Context Protocol.pdf" },
  { title: "Introduction to Agent Skills", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Introduction to agent skills.pdf" },
  { title: "Introduction to Subagents", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Introduction to subagents.pdf" },
  { title: "Model Context Protocol Advanced Topics", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Model Context Protocol Advanced Topics.pdf" },
  { title: "Teaching the AI Fluency Framework", provider: "Anthropic", path: "/Certificates/Anthropc_Certificates/Teaching the Al Fluency Framework.pdf" },
  { title: "AutoCAD", provider: "DigiSkill", path: "/Certificates/Digiskill/Autocad.pdf" },
  { title: "Cloud Computing", provider: "DigiSkill", path: "/Certificates/Digiskill/Cloud_Computing.pdf" },
  { title: "Freelancing", provider: "DigiSkill", path: "/Certificates/Digiskill/Freelancing.pdf" },
  { title: "Full Stack with MERN", provider: "DigiSkill", path: "/Certificates/Digiskill/Fullstack_Withmern.pdf" },
  { title: "Graphic Design", provider: "DigiSkill", path: "/Certificates/Digiskill/Graphic Design.pdf" },
  { title: "SEO", provider: "DigiSkill", path: "/Certificates/Digiskill/Seo.pdf" },
  { title: "WordPress", provider: "DigiSkill", path: "/Certificates/Digiskill/Wordpress.pdf" },
  { title: "Virtual Assistant", provider: "DigiSkill", path: "/Certificates/Digiskill/virtualAssitant.pdf" },
  { title: "Soft Skills", provider: "DigiSkill", path: "/Certificates/Digiskill/certificate_softskill_e06654c1.pdf" },
  { title: "AI Fluency", provider: "Experience", path: "/Certificates/Experience_Letters/flyrank-certificate-of-completion-ai-fluency-3739d6f2-7f70-486c-9481-e1bd80bf1924.pdf" },
  { title: "Backend AI Engineering", provider: "Experience", path: "/Certificates/Experience_Letters/flyrank-certificate-of-completion-backend-ai-engineering-3739d6f2-7f70-486c-9481-e1bd80bf1924.pdf" },
  { title: "Frontend Internship Certificate", provider: "Experience", path: "/Certificates/Experience_Letters/Frontend_Intership_certificate.pdf" },
  { title: "SAWF Experience Letter", provider: "Experience", path: "/Certificates/Experience_Letters/SAWF Experience Letter .pdf" },
];

const providers: ("All" | Provider)[] = [
  "All",
  "Google",
  "Coursera",
  "Anthropic",
  "DigiSkill",
  "Experience",
];

export default function CertificatesSection() {
  const [provider, setProvider] = useState<"All" | Provider | null>(null);

  const visibleCertificates =
    provider === null
      ? []
      : provider === "All"
      ? certificateEntries
      : certificateEntries.filter((entry) => entry.provider === provider);

  return (
    <section id="certificates" className="section certificates">
      <div className="container">
        <div className="certificates-heading">
          <span className="section-label">Certificates & Experience Letters</span>
          <h2 className="section-title">
            Verified Learning. <span className="gradient-text">Real Proof.</span>
          </h2>
          <p className="section-description">
            Google Coursera certificates, Anthropic AI courses, DigiSkill
            certifications, and professional experience documents. Click any
            card to open the original PDF in a new tab.
          </p>
        </div>

        <div className="certificate-filter" aria-label="Certificate provider filter">
          {providers.map((item) => (
            <button
              key={item}
              type="button"
              className={provider === item ? "active" : ""}
              onClick={() => setProvider(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {provider === null ? (
          <div className="certificate-empty" role="status">
            <span className="certificate-empty-icon">
              <FaCertificate />
            </span>
            <h3>Select a provider to view certificates</h3>
            <p>
              Choose All for every document, or select Google, Coursera,
              Anthropic, DigiSkill, or Experience.
            </p>
          </div>
        ) : (
          <div className="certificate-card-grid">
          {visibleCertificates.map((entry, index) => (
            <article
              key={entry.path}
              className="certificate-card"
              style={{ animationDelay: `${Math.min(index * 0.035, 0.35)}s` }}
            >
              <div className="certificate-card-glow" aria-hidden="true" />
              <div className="certificate-card-top">
                <span className="certificate-card-icon">
                  <FaCertificate />
                </span>
                <span className={`certificate-provider provider-${entry.provider.toLowerCase().replaceAll(" ", "-")}`}>
                  {entry.provider}
                </span>
              </div>
              <a
                className="certificate-preview-link"
                href={encodeURI(entry.path)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open full ${entry.title} PDF`}
              >
                <img
                  src={encodeURI(getPreviewPath(entry.path))}
                  alt={`${entry.title} certificate preview`}
                  className="certificate-preview"
                  loading="lazy"
                />
                <span className="certificate-preview-open">
                  View Full PDF <FaExternalLinkAlt />
                </span>
              </a>
              <div className="certificate-card-number">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3>{entry.title}</h3>
              <a
                className="certificate-open-link"
                href={encodeURI(entry.path)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${entry.title} PDF`}
              >
                Open Certificate <FaExternalLinkAlt />
              </a>
            </article>
          ))}
          </div>
        )}
      </div>
    </section>
  );
}
