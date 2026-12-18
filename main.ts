// 把指定文本写入输出目录的 entry.txt，不带末尾换行
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const text =
  "Day 3 of a five-minute task: I've spent 72 hours making sure it can't be done in five minutes.";
const fs = process.getBuiltinModule('node:fs');
const path = process.getBuiltinModule('node:path');
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), text);
