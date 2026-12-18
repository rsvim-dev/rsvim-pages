alias s := sync

# List available recipes.
default:
    @just --list

# Copy Rsvim TypeScript APIs from the sibling rsvim repository into vendor/rsvim.
# API docs are generated from them by docusaurus-plugin-typedoc on start/build.
sync:
    @test -d ../rsvim/src || { echo "Missing Rsvim sources: ../rsvim/src" >&2; exit 1; }
    rm -rf vendor/rsvim
    mkdir -p vendor/rsvim/src
    cp ../rsvim/src/*.ts vendor/rsvim/src/
    cp ../rsvim/tsconfig.json vendor/rsvim/
