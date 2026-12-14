---
sidebar_position: 1
---

# Get Started

Rsvim is the Vim editor reinvented in Rust+JavaScript. It follows the main features, concepts, and philosophy of [Neovim](https://neovim.io/) and [Vim](https://www.vim.org/). Built with [Rust](https://www.rust-lang.org/), [Tokio](https://tokio.rs/), and the [QuickJS](https://github.com/quickjs-ng/quickjs/) JavaScript engine, all Rsvim components are redesigned and reimplemented from scratch using a modern development approach. Its most prominent highlight is first-class support for [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) ([ECMAScript](https://developer.mozilla.org/en-US/docs/Glossary/ECMAScript)) as its configuration language.

What distinguishes Rsvim from the other two:

- With Tokio's multi-threaded async runtime, user input is processed alongside file I/O, network, and CPU-intensive tasks. JavaScript `Promise`s, including `async`/`await`, are also supported natively.
- Multi-file modules and plugins use standard [ES module](https://tc39.es/ecma262/multipage/ecmascript-language-scripts-and-modules.html) `import` declarations. [NPM package](https://www.npmjs.com/) format is also supported, so plugins can be distributed and versioned directly through the [npm registry](https://www.npmjs.com/).
- Script first. You can think of JavaScript as the configuration language for Rsvim. You can also think of Rsvim as a highly specialized JavaScript-based runtime similar to [Node.js](https://nodejs.org/) and [Deno](https://deno.com/), but purpose-built for a text editor: `stdin` receives terminal input, and `stdout` renders the interface.

Rsvim is developed by the [rsvim](https://github.com/rsvim-dev/) community and hosted on [GitHub](https://github.com/rsvim-dev/rsvim) under the Vim License. Perfect compatibility with the existing [Vimscript](https://en.wikipedia.org/wiki/Vimscript) community for Vim and the [Lua](https://neovim.io/doc/user/lua.html) community for Neovim is unrealistic; breaking changes are expected and unavoidable.
