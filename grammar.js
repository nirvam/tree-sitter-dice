/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: 'dice',

  // Handle whitespace automatically
  extras: $ => [/\s/],

  rules: {
    expression: $ => choice(
      $.binary_expression,
      $.primary_expression
    ),

    binary_expression: $ => choice(
      ...[
        ['+', 1],
        ['-', 1],
        ['*', 2],
      ].map(([operator, precedence]) =>
        prec.left(precedence, seq(
          field('left', $.expression),
          field('operator', operator),
          field('right', $.expression)
        ))
      )
    ),

    primary_expression: $ => choice(
      $.parenthesized_expression,
      $.dice,
      $.integer
    ),

    parenthesized_expression: $ => seq(
      '(',
      $.expression,
      ')'
    ),

    dice: $ => seq(
      field('count', optional($.integer)),
      choice('d', 'D'),
      field('sides', choice($.integer, 'f', 'F')),
      optional(field('modifier', $.modifier)),
      optional(field('explode', '!'))
    ),

    modifier: $ => seq(
      field('type', choice('^', 'v')),
      field('count', optional($.integer))
    ),

    integer: $ => /\d+/
  }
});
