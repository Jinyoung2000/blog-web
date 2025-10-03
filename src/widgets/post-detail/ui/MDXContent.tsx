import { compileMDX } from "next-mdx-remote/rsc";
import * as styles from "./MDXContent.css";

interface MDXContentProps {
  content: string;
}

export async function MDXContent({ content }: MDXContentProps) {
  const { content: MDXComponent } = await compileMDX({
    source: content,
    options: {
      parseFrontmatter: false,
    },
  });

  return <div className={styles.mdx}>{MDXComponent}</div>;
}
