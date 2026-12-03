import Link from "next/link";
import { SolutionExplorer } from "@/components/SolutionExplorer";
import { TechnologyStrip } from "@/components/TechnologyStrip";
import { CTA, FAQ } from "@/components/Primitives";
import { services } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="hero container">
        <p className="eyebrow hero-eyebrow">SOFTWARE · DATA · AUTOMATION</p>
        <h1>
          Your technical
          <br />
          delivery <span className="hero-partner">partner.</span>
        </h1>
        <p className="hero-description">
          We build software, make data useful and automate the work in between.
          <br className="desktop-break" /> For agencies, consultancies and
          businesses ready to move forward.
        </p>
        <div className="hero-actions">
          <Link className="button" href="/contact/">
            Discuss your project
          </Link>
          <Link className="button button-secondary" href="#solutions">
            Experience our solutions
          </Link>
        </div>
        <div
          className="hero-signature"
          aria-label="Direct and white-label delivery"
        >
          <span>Direct delivery</span>
          <i />
          <span>Behind your brand</span>
        </div>
        <div className="hero-connection" aria-hidden="true">
          <span>Software</span>
          <b />
          <span>Data</span>
          <b />
          <span>Automation</span>
        </div>
      </section>
      <div className="container trust-line">
        <div className="project-history">
          <strong>200+</strong>
          <span>
            projects completed<small>Across Moryn Network · 2023–2026</small>
          </span>
        </div>
        <div>
          <strong>Your brand, protected.</strong>
          <span>Private delivery and clear ownership.</span>
        </div>
        <div>
          <strong>From brief to handover.</strong>
          <span>One accountable technical partner.</span>
        </div>
      </div>
      <SolutionExplorer />
      <TechnologyStrip />
      <section
        className="section capabilities-section container"
        id="capabilities"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR CAPABILITIES</p>
            <h2>
              Three disciplines.
              <br />
              Connected by delivery.
            </h2>
          </div>
          <p>
            Bring us a defined project or a workflow that needs to work better.
            We connect the right expertise around the outcome.
          </p>
        </div>
        <div className="service-grid">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              className="service-card"
              href={`/services/${s.slug}/`}
            >
              <div className="service-wordmark" aria-hidden="true">
                {i === 0 ? "Software" : i === 1 ? "Data" : "Automation"}
                <span>.</span>
              </div>
              <h3>{s.name}</h3>
              <p>{s.description}</p>
              <ul>
                {s.items.slice(0, 3).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className="card-link">Explore the capability</span>
              <div
                className={`service-art service-art-${i}`}
                aria-hidden="true"
              >
                {i === 0 ? (
                  <>
                    <span />
                    <span />
                    <span />
                  </>
                ) : i === 1 ? (
                  <>
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </>
                ) : (
                  <>
                    <b />
                    <b />
                    <b />
                    <b />
                  </>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="white-label-section">
        <div className="container white-label-grid">
          <div>
            <p className="eyebrow">WHITE-LABEL DELIVERY</p>
            <h2>
              Your relationships.
              <br />
              Your reputation.
              <br />
              <span>Our work behind it.</span>
            </h2>
            <p>
              Give your clients a consistent experience while we handle the
              agreed technical implementation. Branding, communication and
              ownership are defined from the start.
            </p>
            <Link href="/white-label/" className="button button-secondary">
              Explore the partnership
            </Link>
          </div>
          <div className="handover-visual">
            <div className="handover-top">
              <span className="eyebrow">DELIVERY, UNDER YOUR BRAND</span>
              <span className="private-stamp">Private</span>
            </div>
            <div className="partner-identity">
              <span className="partner-mark">Y</span>
              <div>
                <strong>Your company</strong>
                <span>Project delivery package</span>
              </div>
            </div>
            <div className="handover-file">
              <span className="file-extension">SRC</span>
              <span>Source & editable files</span>
              <span className="file-status">Included</span>
            </div>
            <div className="handover-file">
              <span className="file-extension">QA</span>
              <span>Acceptance & verification</span>
              <span className="file-status">Reviewed</span>
            </div>
            <div className="handover-file">
              <span className="file-extension">DOC</span>
              <span>Deployment & operating notes</span>
              <span className="file-status">Prepared</span>
            </div>
            <div className="handover-note">
              <span>CLIENT RELATIONSHIP</span>
              <strong>Always yours.</strong>
            </div>
          </div>
        </div>
      </section>
      <section className="delivery-standard">
        <div className="section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE DELIVERY STANDARD</p>
              <h2>
                Clear commitments.
                <br />A considered process.
              </h2>
            </div>
            <p>
              A shared scope, meaningful review points and a practical handover.
              Each stage moves the project towards an agreed result.
            </p>
          </div>
          <div className="process-rail">
            {[
              {
                title: "Define the outcome",
                text: "Agree the users, inputs, deliverables and acceptance criteria.",
                tag: "Brief & scope",
              },
              {
                title: "Build with visibility",
                text: "Review meaningful milestones and keep decisions moving.",
                tag: "Implementation & review",
              },
              {
                title: "Verify and transfer",
                text: "Check the result and hand over the files, instructions and ownership.",
                tag: "Acceptance & handover",
              },
            ].map((p) => (
              <div className="process-step" key={p.title}>
                <div className="process-node" aria-hidden="true" />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span>{p.tag}</span>
              </div>
            ))}
          </div>
          <Link className="text-link process-link" href="/how-we-work/">
            Our delivery process
          </Link>
        </div>
      </section>
      <section className="audience-section">
        <div className="container audience-grid">
          <div>
            <p className="eyebrow">WHO WE WORK WITH</p>
            <h2>
              Built around
              <br />
              your next
              <br />
              commitment.
            </h2>
          </div>
          <div className="audience-list">
            {[
              {
                title: "Agencies",
                text: "Extend your technical capability for the client projects you need to deliver.",
              },
              {
                title: "Consultancies",
                text: "Turn your understanding of a client’s problem into working software, reporting and automation.",
              },
              {
                title: "Businesses",
                text: "Improve a defined operation with a technical team that works around your existing systems.",
              },
            ].map((a) => (
              <div key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FAQ />
      <CTA
        title="Bring us the next project."
        description="Tell us the outcome you need. We’ll discuss the scope, the delivery plan and how to move it forward."
      />
    </>
  );
}
