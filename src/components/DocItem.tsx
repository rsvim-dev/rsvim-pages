import { useMemo } from "react";
import DocItem, { type Props } from "@theme/DocItem";
import type { TOCItem } from "@docusaurus/mdx-loader";

function apiReferenceToc(toc: readonly TOCItem[]) {
  const entries: TOCItem[] = [];
  let inMemberGroup = false;
  for (const item of toc) {
    const { level, value } = item;
    if (level === 2 || level === 3) {
      inMemberGroup = false;
      if (level === 3 || (value !== "Example" && value !== "See")) {
        entries.push(item);
      }
    } else if (level === 4) {
      inMemberGroup = ["Methods", "Accessors", "Constructors"].includes(value);
    } else if (level === 5 && inMemberGroup) {
      // Skip TypeDoc's group heading and nest members directly under the class.
      entries.push({ ...item, level: 4 });
    }
  }
  return entries;
}

export default function SiteDocItem(props: Props) {
  const { content: Content } = props;
  const content = useMemo(() => {
    const { id } = Content.metadata;
    if (!id.startsWith("api/reference/") && id !== "api/ImportMeta") {
      return Content;
    }

    // Both desktop and mobile read the TOC from the MDX component.
    const toc = apiReferenceToc(Content.toc);
    return Object.assign(() => <Content />, Content, { toc });
  }, [Content]);

  return <DocItem {...props} content={content} />;
}
