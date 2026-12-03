export function TechnologyStrip() {
  const tools = [
    ["react", "React"],
    ["nextdotjs", "Next.js"],
    ["python", "Python"],
    ["postgresql", "PostgreSQL"],
    ["n8n", "n8n"],
    ["typescript", "TypeScript"],
  ];
  return (
    <section
      className="technology-section container"
      aria-label="Selected implementation technologies"
    >
      <p>Selected technologies. Connected expertise.</p>
      <div>
        {tools.map(([file, name]) => (
          <span key={file}>
            <img
              src={`/technology/${file}.svg`}
              width="25"
              height="25"
              alt=""
            />
            <span>{name}</span>
          </span>
        ))}
      </div>
      <small>Technology is selected to fit the project.</small>
    </section>
  );
}
