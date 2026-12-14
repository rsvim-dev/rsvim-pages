---
title: Motivation
authors: [linrongbin16]
tags: [product]
---

[Vim](https://www.vim.org/) and [Neovim](https://neovim.io/) are popular editors loved by developers and writers worldwide, and I am one of them.

{/* truncate */}

## History

During the development of Vim led by [Bram Moolenaar](https://en.wikipedia.org/wiki/Bram_Moolenaar), there has always been a trend that users want to turn Vim into an IDE by adding plugins: file explorers, UI components and icons, code completion, diagnostics, code formatting, and more. Vim uses [vimscript](<https://en.wikipedia.org/wiki/Vim_(text_editor)#Vim_script>) as its first-class citizen to support these plugins, but the language is niche and holds people back from creating their own plugins or contributing to the Vim project itself (perhaps it is also related to the documentation and syntax design of vimscript). The tension between Vim's extensibility and user needs has kept growing.

Then Neovim came along in [2014](<https://en.wikipedia.org/wiki/Vim_(text_editor)#Neovim>). To provide richer and friendlier features, as well as an editing experience closer to an IDE, it introduced [Lua](https://www.lua.org/) as its scripting language and [LuaJIT](https://luajit.org/) as its runtime. This caused a lot of controversy at the beginning: Lua brought breaking changes that were no longer compatible with vimscript (which, as a scripting language designed for Vim, does fit the editor better), and it was not as popular among developers as [Python](https://www.python.org/) or [JavaScript](https://en.wikipedia.org/wiki/JavaScript)/[TypeScript](https://www.typescriptlang.org/). Before Neovim and Lua, the Vim community usually used external languages to implement complex plugins such as auto-completion and file explorers. However, the [IPC](https://en.wikipedia.org/wiki/Inter-process_communication) overhead between the editor and the language interpreter/runtime could not be eliminated, and adding an additional language was not out of the box.

Neovim's choice proved successful: LuaJIT greatly improved performance, and Lua offered much better syntax (compared with vimscript) for handling users' own logic. This encouraged more users (including me) to create their own plugins and contribute to the Neovim project. Meanwhile, Vim introduced [vimscript9](https://www.vim.org/vim90.php) as a better scripting language to replace the original vimscript, but this still requires a lot of effort in development, maintenance, time, and user feedback. Obviously, embedding a ready-made scripting language is much easier and faster.

## Script

Script plays a most important role in the (Neo)Vim editor: it drives the appearance and behavior of the editor, schedules background tasks, communicates with remote processes, and so on. It also turns the editor into a language interpreter/runtime/virtual machine at the same time. When we regard the (Neo)Vim editor as a language interpreter, more topics come up:

- Modern programming language features:
  - Functional programming: closures, no side effects, etc.
  - Built-in async/await.
  - Static typing.
  - And much more.
- Package management, upgrades, and distribution, for example:
  - [Luarocks](https://luarocks.org/) for Lua.
  - [Npm](https://www.npmjs.com/) for JS/TS.
  - [Pip](https://packaging.python.org/en/latest/tutorials/installing-packages/) for Python.

The disadvantages of choosing Lua gradually emerged: after all, it is limited by its poor syntax design and lacks broad community support, far behind the popular scripting languages mentioned above.

That's why the idea of rewriting (reinventing) the (Neo)Vim editor with Rust + JavaScript came up. Compared with C/C++, Rust provides many powerful and productive features, not to mention its toolchains and active community. As for scripts, we hope to have a scripting language with the following features:

- Includes the modern features of the scripting languages above, plus a package management system.
- Popular and widely used, with an active development community.
- Excellent performance that won't make the editor lag.

We don't have many options:

- Python is too slow.
- Other scripting languages like Lua/vimscript/Lisp are not that popular, and some new scripting languages are too young to be widely used.

JavaScript meets most of the requirements. Google has spent millions of dollars and tons of engineering hours on the [V8](https://v8.dev/) engine, and the community has also produced [QuickJS](https://bellard.org/quickjs/); both are great solutions to embed in the editor. But JS has a bad and chaotic syntax, and its success actually belongs to browsers and the web industry, not JS itself. So the ultimate goal is to write scripts in TypeScript, with JS playing the role of the middle layer under the hood. TypeScript makes up for some shortcomings of JS:

- More elegant and beautiful syntax design.
- Static typing.
- Fully compatible with JS and the community.

## TUI

Another strong trend is that more and more (Neo)Vim plugins provide complex UI widgets by customizing [floating windows](https://neovim.io/doc/user/api.html#_floating-windows) and [buffers](https://vimhelp.org/windows.txt.html#buffers). There are even some TUI libraries/frameworks that treat (Neo)Vim as a screen containing UI widgets. This idea leads us to look at modern GUI frameworks and even web UI components, such as [Qt](https://www.qt.io/), [Tk](https://www.tcl.tk/)/[Tkinter](https://docs.python.org/3/library/tkinter.html), [Material UI](https://mui.com/material-ui/), and [Iced](https://iced.rs/).

Most GUI frameworks support the following features:

1. Coordinate system: manages the shape, position, and size of the UI in 2D coordinates, as well as collision and superposition in 3D (by introducing the 3rd dimension, Z-index).
2. Event handling: since keyboard/mouse events can be located according to position and shape, they can be dispatched to the handlers (callbacks) bound to UI components, simplifying user logic.
3. Layout: the UI shape can be fixed or flexible, and can even be managed by mechanisms such as [CSS flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox), such as rows, columns, and grids.
4. Specialized UI components: buttons, pop-up windows, dialog boxes, content previewers, text editing windows, etc.

By introducing a TUI engine with such concepts, visual effects can be improved, widget behavior can be standardized, and plugin development workload can be reduced.
