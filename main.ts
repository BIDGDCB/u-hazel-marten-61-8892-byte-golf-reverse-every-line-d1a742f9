import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const [name] = readdirSync(input);
let text = readFileSync(`${input}/${name}`, "utf8");
if (text && !text.endsWith("\n")) {
  text += "\n";
}
text = text.replace(/[^\n]+/g, (line) => [...line].reverse().join(""));
writeFileSync(`${output}/${name.replace(".in", ".out")}`, text);
