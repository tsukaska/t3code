import type { Root, RootContent } from "mdast";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { absoluteFilePathMatches } from "./markdownLinks.ts";

const parser = unified().use(remarkParse).use(remarkGfm, { singleTilde: false });
// One after a `/` can only open a strikethrough, never close one, and a path such as `/~me/a.ts`
// links only as written.
const SINGLE_TILDE = /(?<![~/])~(?!~)/g;

const literalTildes = (text: string) =>
  text.replace(SINGLE_TILDE, (tilde, index: number) =>
    /(?<!\\)(?:\\\\)*\\$/.test(text.slice(0, index)) ? tilde : `\\${tilde}`,
  );

/**
 * Escapes single tildes in prose, which GFM can read as a strikethrough (`~/a and (~/b`), for the
 * phones' native Markdown parser, which has no `singleTilde: false`. `~~old~~` still strikes.
 * A bare file path that needs an escape is written as a link here: in a path, the renderers' own
 * file linking would read the escape as a separator (`C:\foo\~bar.txt`) or skip it.
 */
export function markdownWithLiteralSingleTildes(
  markdown: string,
  windowsDrivePaths?: boolean,
): string {
  if (markdown.indexOf("~") === markdown.lastIndexOf("~")) return markdown;
  // remark-parse leaves one leading BOM out of its offsets.
  const bom = markdown.startsWith("\uFEFF") ? "\uFEFF" : "";
  const source = markdown.slice(bom.length);
  let result = bom;
  let cursor = 0;
  const visit = (node: Root | RootContent, inLink = false) => {
    if (node.type === "text") {
      const start = node.position?.start.offset;
      const end = node.position?.end.offset;
      if (start === undefined || end === undefined) return;
      const text = source.slice(start, end);
      result += source.slice(cursor, start);
      let copied = 0;
      for (const file of inLink ? [] : absoluteFilePathMatches(text, windowsDrivePaths)) {
        const { index, path, href, isDrivePath } = file;
        if (path.search(SINGLE_TILDE) === -1) continue;
        // Only a path that needs no Markdown decoding is the file as written.
        if (text !== node.value && (isDrivePath ? /&/ : /[\\&]/).test(path)) continue;
        const label = path.replace(/[\\[\]&]|(?<!~)~(?!~)/g, "\\$&");
        // `/` in a drive path too: parsers disagree on whether `\` in one is an escape.
        const destination = (isDrivePath ? href.replaceAll("\\", "/") : href).replace(
          /[[\]&]/g,
          "\\$&",
        );
        result += `${literalTildes(text.slice(copied, index))}[${label}](<${destination}>)`;
        copied = index + path.length;
      }
      result += literalTildes(text.slice(copied));
      cursor = end;
    } else if (
      "children" in node &&
      // A bare URL's label is its address, where a backslash would stay.
      !(node.type === "link" && source[node.position?.start.offset ?? 0] !== "[")
    ) {
      const link = inLink || node.type === "link" || node.type === "linkReference";
      node.children.forEach((child) => visit(child, link));
    }
  };
  visit(parser.parse(source));
  return result + source.slice(cursor);
}
