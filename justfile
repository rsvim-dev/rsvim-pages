rsvim_src := "../rsvim/runtime"
import_meta := "00__web/classes/ImportMeta.md"

# List available recipes.
default:
    @just --list

# Sync API docs from the sibling rsvim repository.
sync:
    @test -d "{{rsvim_src}}" || { echo "Missing rsvim runtime: {{rsvim_src}}" >&2; exit 1; }
    rm -rf runtime typedoc
    cp -R "{{rsvim_src}}" runtime

    npm run typedoc
    test -d typedoc/00__web
    test -d typedoc/01__rsvim

    # Preserve the hand-written ImportMeta page before replacing the API docs.
    cp "docs/api/{{import_meta}}" "typedoc/{{import_meta}}"
    rm -rf docs/api/00__web docs/api/01__rsvim
    cp -R typedoc/00__web typedoc/01__rsvim docs/api/

    git status
