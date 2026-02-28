const recast = require("recast");
const tsParser = require("@babel/parser");

const ast = recast.parse("let x: number = 5;", {
  parser: {
    parse(source) {
      return tsParser.parse(source, {
        sourceType: "module",
        plugins: ["typescript"],
      });
    },
  },
});

const output = recast.print(ast).code;
console.log(output);