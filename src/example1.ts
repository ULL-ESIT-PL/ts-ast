import * as ts from "typescript";

const node = ts.factory.createVariableStatement(
  undefined,
  ts.factory.createVariableDeclarationList(
    [ // const x: number = 42;
      ts.factory.createVariableDeclaration(
        "x",
        undefined,
        ts.factory.createKeywordTypeNode(ts.SyntaxKind.NumberKeyword),
        ts.factory.createNumericLiteral("42")
      )
    ],
    ts.NodeFlags.Const
  )
);

const sourceFile = ts.createSourceFile(
  "file.ts",
  "",
  ts.ScriptTarget.ESNext,
  false,
  ts.ScriptKind.TS
);

const printer = ts.createPrinter({
  newLine: ts.NewLineKind.LineFeed,
});

const result = printer.printNode(
  ts.EmitHint.Unspecified,
  node,
  sourceFile
);

console.log(result);