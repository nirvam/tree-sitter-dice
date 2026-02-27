package tree_sitter_dice_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_dice "github.com/tree-sitter/tree-sitter-dice/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_dice.Language())
	if language == nil {
		t.Errorf("Error loading Dice grammar")
	}
}
