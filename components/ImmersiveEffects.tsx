"use client";

import { useEffect } from "react";

const revealSelector =
  ".nav-logo, .nav-links, .nav-link, .nav-cta, .hero-greeting, .hero-name, .hero-role, .hero-description, .hero-buttons, .hero-stats > div, .hero-image-wrapper, .hero-badge, .scroll-indicator, .section .section-label, .section h1, .section h2, .section h3, .section p, .section a, .section button, .section img, .section label, .section input, .section textarea, .about-image-side, .about-image-frame, .about-content, .about-text, .about-info-item, .about-buttons, .skill-category, .skill-item, .skill-item-icon, .skill-bar, .timeline-item, .timeline-date, .timeline-card, .timeline-title, .timeline-company, .timeline-description, .it-support-current, .it-support-card, .it-support-card-icon, .it-support-card h3, .it-support-card p, .project-filter button, .project-empty, .project-card, .project-title, .project-desc, .project-tags, .project-tag, .project-info > div, .certificate-filter button, .certificate-empty, .certificate-card, .certificate-card h3, .certificate-card > a, .certificate-provider, .contact-info, .contact-info-item, .contact-social, .contact-form-wrapper, .form-group, .form-submit, .footer-brand, .footer-brand-text, .footer-links, .footer-link, .footer-social, .footer-copyright, .footer-made-with, .footer-bottom";

const tiltSelector =
  ".about-image-frame, .skill-category, .timeline-card, .it-support-card, .project-card, .project-empty, .certificate-card, .certificate-empty, .contact-form-wrapper";

export default function ImmersiveEffects() {
  useEffect(() => {
    const root = document.documentElement;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {
      const observedElements = new Set<HTMLElement>();
      const tiltElements = new Set<HTMLElement>();

      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle(
              "immersive-reveal-visible",
              entry.isIntersecting
            );
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
      );

      const handlePointerMove = (event: PointerEvent) => {
        root.style.setProperty("--pointer-x", `${event.clientX}px`);
        root.style.setProperty("--pointer-y", `${event.clientY}px`);
      };

      let scrollFrame = 0;
      const handleScroll = () => {
        if (scrollFrame) return;
        scrollFrame = window.requestAnimationFrame(() => {
          const scrollRange =
            document.documentElement.scrollHeight - window.innerHeight;
          const progress =
            scrollRange > 0 ? Math.min(window.scrollY / scrollRange, 1) : 0;
          root.style.setProperty(
            "--scroll-parallax",
            `${window.scrollY * 0.035}px`
          );
          root.style.setProperty("--scroll-progress", progress.toFixed(3));
          scrollFrame = 0;
        });
      };

      const handleTilt = (event: PointerEvent) => {
        const element = event.currentTarget as HTMLElement;
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        element.style.setProperty("--tilt-x", `${-y * 7}deg`);
        element.style.setProperty("--tilt-y", `${x * 9}deg`);
        element.style.setProperty("--tilt-glow-x", `${(x + 0.5) * 100}%`);
        element.style.setProperty("--tilt-glow-y", `${(y + 0.5) * 100}%`);
      };

      const resetTilt = (event: PointerEvent) => {
        const element = event.currentTarget as HTMLElement;
        element.style.setProperty("--tilt-x", "0deg");
        element.style.setProperty("--tilt-y", "0deg");
        element.style.setProperty("--tilt-glow-x", "50%");
        element.style.setProperty("--tilt-glow-y", "50%");
      };

      const setupElements = () => {
        document
          .querySelectorAll<HTMLElement>(revealSelector)
          .forEach((element) => {
            if (observedElements.has(element)) return;
            element.classList.add("immersive-reveal-ready");
            element.classList.remove("immersive-reveal-visible");
            const siblingIndex = element.parentElement
              ? Array.from(element.parentElement.children).indexOf(element)
              : 0;
            element.style.setProperty(
              "--reveal-delay",
              `${Math.min(siblingIndex * 0.045, 0.27)}s`
            );
            observedElements.add(element);
            revealObserver.observe(element);
          });

        document
          .querySelectorAll<HTMLElement>(tiltSelector)
          .forEach((element) => {
            if (tiltElements.has(element)) return;
            tiltElements.add(element);
            element.addEventListener("pointermove", handleTilt);
            element.addEventListener("pointerleave", resetTilt);
          });
      };

      setupElements();
      handleScroll();

      const mutationObserver = new MutationObserver((records) => {
        let addedMatchingElement = false;
        let hasChildChanges = false;

        records.forEach((record) => {
          if (record.type === "childList") {
            hasChildChanges = true;
            return;
          }

          const element = record.target as HTMLElement;
          if (!element.matches(revealSelector)) return;
          if (!observedElements.has(element)) {
            addedMatchingElement = true;
          } else if (!element.classList.contains("immersive-reveal-ready")) {
            element.classList.add("immersive-reveal-ready");
            revealObserver.unobserve(element);
            revealObserver.observe(element);
          }
        });

        if (addedMatchingElement || hasChildChanges) setupElements();
      });
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class"],
      });

      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        revealObserver.disconnect();
        mutationObserver.disconnect();
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("scroll", handleScroll);
        if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
        tiltElements.forEach((element) => {
          element.removeEventListener("pointermove", handleTilt);
          element.removeEventListener("pointerleave", resetTilt);
        });
      };
    }

    return undefined;
  }, []);

  return (
    <>
      <div className="immersive-cursor-light" aria-hidden="true" />
      <div className="immersive-ambient-grid" aria-hidden="true" />
    </>
  );
}
