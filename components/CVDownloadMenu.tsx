import type { ReactNode } from "react";

type CVDownloadMenuProps = {
  className: string;
  children: ReactNode;
  onDownload?: () => void;
};

export default function CVDownloadMenu({
  className,
  children,
  onDownload,
}: CVDownloadMenuProps) {
  return (
    <details className="cv-download-menu">
      <summary className={className}>{children}</summary>
      <div className="cv-download-menu-options">
        <a href="/api/download?type=ai-ml" onClick={onDownload}>
          AI &amp; Machine Learning CV
        </a>
        <a href="/api/download?type=it-support" onClick={onDownload}>
          IT Support &amp; Security CV
        </a>
      </div>
    </details>
  );
}
