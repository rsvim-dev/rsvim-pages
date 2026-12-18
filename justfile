alias s := sync

# List available recipes.
default:
    @just --list

# Generate API docs from the sibling rsvim repository into docs/api/reference.
sync:
    @test -d ../rsvim/src || { echo "Missing Rsvim sources: ../rsvim/src" >&2; exit 1; }
    npm run typedoc
    git status
