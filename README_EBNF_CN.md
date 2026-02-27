# tree-sitter-dice EBNF 语法规范 (中文版)

中文 | [English](README_EBNF.md)

本文档提供了 `tree-sitter-dice` 语法的 [EBNF](https://zh.wikipedia.org/zh-hans/EBNF) 形式化描述。

## 📜 语法规则 (Grammar)

```ebnf
(* 解析器自动忽略空白字符 *)
whitespace = { " " | "	" | "
" | "" } ;

(* 语法的根节点 *)
expression = binary_expression | primary_expression ;

(* 操作符优先级: * (2) > +, - (1) *)
binary_expression = expression , ( "+" | "-" | "*" ) , expression ;

primary_expression = parenthesized_expression | dice | integer ;

parenthesized_expression = "(" , expression , ")" ;

(* 掷骰表达式 (Dice Expression) *)
dice = [ integer ] , ( "d" | "D" ) , ( integer | "f" | "F" ) , [ modifier ] , [ explode ] ;

(* 修饰符 (Modifiers) *)
modifier = ( "^" | "v" ) , [ integer ] ;

(* 爆炸骰指示符 (Explosive Dice) *)
explode = "!" ;

(* 基础 Token *)
integer = { "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" }+ ;
```

## 🛠 解析逻辑说明 (Parsing Logic)

1.  **优先级**: 在 `tree-sitter` 实现中通过 `prec.left` 处理。乘法 (`*`) 的优先级高于加减法 (`+`, `-`)。
2.  **掷骰次数**: 可选。默认值为 `1`（例如 `d20` 等同于 `1d20`）。
3.  **Fudge 骰子**: 由 `f` 或 `F` 指示。面数被解析为结果序列 `[-1, 0, 1]`。
4.  **修饰符**:
    - `^n`: 保留 `n` 个最高值。
    - `vn`: 保留 `n` 个最低值。
    - 若 `n` 被省略，默认值为 `1`。
5.  **爆炸骰**: 若存在 `!`，当投出骰子的最大面值时，该骰子将触发重投。
