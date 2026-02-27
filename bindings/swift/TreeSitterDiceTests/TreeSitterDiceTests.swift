import XCTest
import SwiftTreeSitter
import TreeSitterDice

final class TreeSitterDiceTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_dice())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Dice grammar")
    }
}
