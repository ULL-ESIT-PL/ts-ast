import { Project, VariableDeclarationKind } from "ts-morph";

const project = new Project();

const file = project.createSourceFile("example.ts", "let a = 1;", { overwrite: true });

file.addVariableStatement({
  declarationKind: VariableDeclarationKind.Const,
  declarations: [
    { name: "b", initializer: "2" }
  ]
});

console.log(file.getFullText());