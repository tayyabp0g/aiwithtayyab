"use client";

import {
  FaDatabase,
  FaFingerprint,
  FaNetworkWired,
  FaServer,
  FaShieldAlt,
  FaTools,
  FaVideo,
} from "react-icons/fa";

const supportServices = [
  {
    title: "Server Management",
    description:
      "Operating system setup, user administration, service monitoring, updates, and reliable day-to-day server support.",
    icon: <FaServer />,
  },
  {
    title: "LAN / Wi-Fi & Networking",
    description:
      "LAN/Wi-Fi troubleshooting, router and switch configuration, connectivity diagnosis, and network maintenance.",
    icon: <FaNetworkWired />,
  },
  {
    title: "Security & Access Control",
    description:
      "Network security practices, account access control, CCTV support, and secure device configuration.",
    icon: <FaShieldAlt />,
  },
  {
    title: "Backup & Data Recovery",
    description:
      "Data backup planning, recovery assistance, file restoration, and practical safeguards for critical information.",
    icon: <FaDatabase />,
  },
  {
    title: "Hardware & Software Support",
    description:
      "System installation, software configuration, hardware troubleshooting, and end-user technical support.",
    icon: <FaTools />,
  },
  {
    title: "Biometric & CCTV Systems",
    description:
      "Installation and support for biometric attendance devices, CCTV cameras, recording systems, and related access equipment.",
    icon: <FaVideo />,
  },
];

export default function ITSupportSection() {
  return (
    <section id="it-support" className="section it-support">
      <div className="it-support-orb it-support-orb-one" aria-hidden="true" />
      <div className="it-support-orb it-support-orb-two" aria-hidden="true" />

      <div className="container">
        <div className="it-support-heading">
          <span className="section-label">IT Support & Infrastructure</span>
          <h2 className="section-title">
            Reliable Systems. <span className="gradient-text">Secure Operations.</span>
          </h2>
          <p className="section-description">
            IT Support Specialist at Shalimar Group of Companies, keeping
            hardware, networks, servers, security systems, and users running
            smoothly.
          </p>
        </div>

        <div className="it-support-current">
          <div className="it-support-current-icon">
            <FaFingerprint />
          </div>
          <div>
            <span className="it-support-status">Current Role · 06/2026 – Present</span>
            <h3>IT Support Specialist</h3>
            <p>Shalimar Group of Companies · Sargodha, Pakistan</p>
          </div>
          <div className="it-support-current-chip">On-site IT Operations</div>
        </div>

        <div className="it-support-grid">
          {supportServices.map((service, index) => (
            <article
              key={service.title}
              className="it-support-card"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="it-support-card-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="it-support-card-line" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
