// Only keep the application's nodes, plugins and toolbar after the Lexical code.
export function canvasSource(text) {
  const start = text.indexOf("var ua=e.i(87592)");
  if (start < 0) throw Error("Unknown Canvas boundary");
  const app = text
    .slice(start)
    .replace(
      /function\(e,t\)\{let n=null,r=null,i=null,l=null,o=null,s=null,a=\(\)=>\{\};function u\(u\)[\s\S]*?\}\(o,e=>\{e.forEach/,
      "markSelection(o,e=>{e.forEach",
    );
  return (
    "e=>{var t=e.i(268601),n=e.i(357287),aO=e.i(975705),aK=e.i(971910),aW=e.i(670245),aX=e.i(811368);" +
    app
  );
}
export const canvasImports = `
import {DecoratorNode as nG,$applyNodeReplacement as rQ,$isParagraphNode as n6,$isTextNode as tG,$setSelection as rk,$getSelection as nf,$isRangeSelection as t7,SELECTION_CHANGE_COMMAND as ex,$createParagraphNode as n7,FORMAT_TEXT_COMMAND as eO,$createRangeSelection as nd,UNDO_COMMAND as eL,REDO_COMMAND as eP,$getRoot as rC,ElementNode as nq} from 'lexical';
import {$createTableCellNode as lv,TableNode as og,TableRowNode as lk,TableCellNode as ly,$isTableNode as op,$isTableRowNode as lE,$isTableCellNode as lS,$createTableNode as oh,$createTableRowNode as lN} from '@lexical/table';
import {$convertFromMarkdownString as aF,$convertToMarkdownString as aA,UNORDERED_LIST as a_,CODE as am,HEADING as ah,ORDERED_LIST as ay,QUOTE as ap,BOLD_ITALIC_STAR as ax,BOLD_ITALIC_UNDERSCORE as av,BOLD_STAR as aS,BOLD_UNDERSCORE as aC,INLINE_CODE as ab,ITALIC_STAR as ak,ITALIC_UNDERSCORE as aT,STRIKETHROUGH as aw,LINK as aN} from '@lexical/markdown';
import {HorizontalRuleNode as aM,$isHorizontalRuleNode as aB,$createHorizontalRuleNode as az} from '@lexical/react/LexicalHorizontalRuleNode';
import {useLexicalComposerContext as aP} from '@lexical/react/LexicalComposerContext';
import {$restoreEditorState as ln,mergeRegister as i4,$findMatchingParent as lt,addClassNamesToElement as i8,removeClassNamesFromElement as le,markSelection} from '@lexical/utils';
import {$isListNode as oW,REMOVE_LIST_COMMAND as oJ,INSERT_UNORDERED_LIST_COMMAND as oU,INSERT_ORDERED_LIST_COMMAND as oH,ListNode as oD,ListItemNode as oO} from '@lexical/list';
import {$isHeadingNode as se,$createHeadingNode as o8,$createQuoteNode as o3,HeadingNode as o4,QuoteNode as o2} from '@lexical/rich-text';
import {$isLinkNode as sB,TOGGLE_LINK_COMMAND as sW,LinkNode as sM} from '@lexical/link';
import {$setBlocksType as iZ} from '@lexical/selection';
import {$createCodeNode as sd,CodeNode as su,CodeHighlightNode as sy,registerCodeHighlighting} from '@lexical/code';
import {$generateHtmlFromNodes as ls} from '@lexical/html';
import {LexicalComposer as aV} from '@lexical/react/LexicalComposer';
import {RichTextPlugin as a1} from '@lexical/react/LexicalRichTextPlugin';
import {ContentEditable as a7} from '@lexical/react/LexicalContentEditable';
import {LexicalErrorBoundary as ur} from '@lexical/react/LexicalErrorBoundary';
import {MarkdownShortcutPlugin as a$} from '@lexical/react/LexicalMarkdownShortcutPlugin';
import {HistoryPlugin as a8} from '@lexical/react/LexicalHistoryPlugin';
import {AutoFocusPlugin as aU} from '@lexical/react/LexicalAutoFocusPlugin';
import {TablePlugin as ui} from '@lexical/react/LexicalTablePlugin';
import {ListPlugin as ul} from '@lexical/react/LexicalListPlugin';
import {LinkPlugin as uo} from '@lexical/react/LexicalLinkPlugin';
import {useEffect} from 'react';
function us(){const [editor]=aP();useEffect(()=>registerCodeHighlighting(editor),[editor]);return null}
`;
