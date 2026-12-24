function parse(content) {
  const blocks = [];
  let list = null;

  for (const rawLine of content.split("\n")) {
    const line = rawLine.trim();

    if (line.startsWith("- ")) {
      if (!list) {
        list = [];
        blocks.push({ type: "list", items: list });
      }
      list.push(line.slice(2));
      continue;
    }

    list = null;
    if (!line) continue;

    if (line.startsWith("## ")) blocks.push({ type: "heading", text: line.slice(3) });
    else blocks.push({ type: "paragraph", text: line });
  }
  return blocks;
}

export default function TopicContent({ content }) {
  return (
    <div className="max-w-3xl text-lg leading-8 text-slate-700">
      {parse(content).map((block, index) => {
        if (block.type === "heading") {
          return (
            <h2 key={index} className="mb-2 mt-8 text-2xl font-extrabold text-slate-900">
              {block.text}
            </h2>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={index} className="my-4 list-disc space-y-1 pl-6">
              {block.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index} className="my-4">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}