# tree-sitter-dice

中文 | [English](README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

一款专为掷骰表达式（Dice Expressions）设计的增量式 [tree-sitter](https://github.com/tree-sitter/tree-sitter) 语法解析器。

本解析器是 [feishu-dice-bot](https://github.com/nirvam/feishu-dice-bot-rust) 的核心语法引擎。

## 🎲 核心特性

- **标准掷骰**: `1d20`, `4d6`, `d100`
- **修饰符**:
    - `^n` (取高): `4d6^3` (保留 3 个最高值)
    - `vn` (取低): `2d20v1` (保留 1 个最低值)
- **特殊掷骰**:
    - `!` (爆炸骰): `1d10!` (投出最大值时重投)
    - `f` (Fudge/Fate 骰子): `4df` (生成 `[-1, 0, 1]` 的序列)
- **复杂运算**: 完整支持 `+`, `-`, `*` 以及嵌套括号 `(2d6+2)*1.5`。
- **鲁棒性**: 支持空白字符处理 (`1 d 20 + 5`)，并能解析增量更新。

## 🚀 快速上手

### Rust

```toml
[dependencies]
tree-sitter = "0.25"
tree-sitter-dice = { git = "https://github.com/nirvam/tree-sitter-dice" }
```

```rust
use tree_sitter::Parser;
use tree_sitter_dice::LANGUAGE;

fn main() {
    let mut parser = Parser::new();
    parser.set_language(&LANGUAGE.into()).expect("Error loading dice grammar");
    let input = "3d6!^2 + 5";
    let tree = parser.parse(input, None).unwrap();
    println!("{}", tree.root_node().to_sexp());
}
```

## ☕ 赞助

如果你觉得这个解析器对你的跑团机器人或模拟工具有所帮助，欢迎考虑赞助开发者：

| 平台 | 链接 |
| :--- | :--- |
| **Ko-Fi** | [☕ Ko-Fi](https://ko-fi.com/nirvam) |
| **Buy me a coffee** | [☕ Buy me a coffee](https://www.buymeacoffee.com/nirvam) |
| **BTC** | `bc1qfu9l9en5f97m80jkw6w909qjeha7j06f79vvtf` |

你的支持是维护此项目的最大动力！

## 📜 许可证

MIT

## 👥 作者

- **Marvin Zhang** ([@nirvam](https://github.com/nirvam)) - 原始作者
- **Google Gemini CLI** - AI 联合开发者与架构师
