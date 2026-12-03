import { PageHero } from "./Primitives";
export function LegalPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero
        label="COMPANY INFORMATION"
        title={title}
        description={description}
      />
      <div className="container legal-content">
        {children}
        <p className="legal-updated">Updated 3 December 2026</p>
      </div>
    </>
  );
}
