# EBNF Grammar Specification for tree-sitter-dice

[中文版](README_EBNF_CN.md) | English

This document provides a formal [EBNF](https://en.wikipedia.org/wiki/Extended_Backus%E2%80%93Naur_form) representation of the `tree-sitter-dice` grammar.

## 📜 Grammar

```ebnf
(* Whitespace is ignored by the parser *)
whitespace = { " " | "	" | "
" | "" } ;

(* Root of the grammar *)
expression = binary_expression | primary_expression ;

(* Operator Precedence: * (2) > +, - (1) *)
binary_expression = expression , ( "+" | "-" | "*" ) , expression ;

primary_expression = parenthesized_expression | dice | integer ;

parenthesized_expression = "(" , expression , ")" ;

(* Dice Expression *)
dice = [ integer ] , ( "d" | "D" ) , ( integer | "f" | "F" ) , [ modifier ] , [ explode ] ;

(* Modifiers *)
modifier = ( "^" | "v" ) , [ integer ] ;

(* Explosive Dice indicator *)
explode = "!" ;

(* Basic Tokens *)
integer = { "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" }+ ;
```

## 🛠 Parsing Logic

1.  **Operator Precedence**: Handled via `prec.left` in the `tree-sitter` implementation. Multiplication (`*`) is evaluated before addition/subtraction.
2.  **Dice count**: Optional. Defaults to `1` (e.g., `d20` is interpreted as `1d20`).
3.  **Fudge Dice**: Indicated by `f` or `F`. Sides are interpreted as `[-1, 0, 1]`.
4.  **Modifiers**:
    - `^n`: Keep the `n` highest values.
    - `vn`: Keep the `n` lowest values.
    - If `n` is omitted, defaults to `1`.
5.  **Explosion**: If `!` is present, a die is re-rolled whenever its maximum value is rolled.
