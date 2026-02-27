# tree-sitter-dice

[中文版](README_CN.md) | English

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Build Status](https://github.com/nirvam/tree-sitter-dice/actions/workflows/ci.yml/badge.svg)](https://github.com/nirvam/tree-sitter-dice/actions)

A high-performance, incremental [tree-sitter](https://github.com/tree-sitter/tree-sitter) grammar for dice expressions, designed for RPG bots, tabletop game tools, and simulation engines.

This is the core parsing engine used by [feishu-dice-bot](https://github.com/nirvam/feishu-dice-bot-rust).

## 🎲 Features

- **Standard Dice**: `1d20`, `4d6`, `d100`
- **Modifiers**:
    - `^n` (Keep High): `4d6^3` (Keep 3 highest)
    - `vn` (Keep Low): `2d20v1` (Keep 1 lowest)
- **Special Dice**:
    - `!` (Exploding Dice): `1d10!` (Re-roll on max value)
    - `f` (Fudge/Fate Dice): `4df` (Rolls `[-1, 0, 1]`)
- **Complex Arithmetic**: Full support for `+`, `-`, `*`, and nested parentheses `(2d6+2)*1.5`.
- **Robustness**: Incremental parsing with whitespace tolerance (`1 d 20 + 5`).

## 🚀 Usage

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

## ☕ Buy me a coffee

If this project helps you roll better crits, consider supporting the developer:

| Platform | Link |
| :--- | :--- |
| **Ko-Fi** | [☕ Ko-Fi](https://ko-fi.com/nirvam) |
| **Buy me a coffee** | [☕ Buy me a coffee](https://www.buymeacoffee.com/nirvam) |
| **BTC** | `bc1qfu9l9en5f97m80jkw6w909qjeha7j06f79vvtf` |

## 📜 License

MIT

## 👥 Authors

- **Marvin Zhang** ([@nirvam](https://github.com/nirvam)) - Original Creator
- **Google Gemini CLI** - AI Co-pilot & Architect
