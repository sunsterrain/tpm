import { parse } from "@babel/parser";
import trav from "@babel/traverse";
export function analyze(g) {
  const ast = parse("(" + g.src + ")");
  let refs;
  trav.default(ast, {
    ArrowFunctionExpression(p) {
      if (!refs) {
        refs = p.scope.getBinding(p.node.params[0]?.name)?.referencePaths || [];
        p.stop();
      }
    },
  });
  return { ast, refs: refs || [] };
}
