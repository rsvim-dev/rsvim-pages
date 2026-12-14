---
sidebar_position: 1
---

# Introduction

Most general-purpose scripting languages, such as [Python](https://www.python.org/), ship built-in types, classes, functions (for example, [`len`](https://docs.python.org/3/library/functions.html#len)), and a standard library (for example, [`datetime`](https://docs.python.org/3/library/datetime.html#module-datetime)) with their interpreters. JavaScript runtimes play a similar role. The JavaScript language is defined by the [ECMA-262](https://ecma-international.org/publications-and-standards/standards/ecma-262/) standard and implemented by engines such as [QuickJS](https://github.com/quickjs-ng/quickjs/). A JavaScript runtime provides a standard library, schedules asynchronous tasks, and fills in other gaps. The standard library mainly consists of:

- [Web APIs](https://developer.mozilla.org/en-US/docs/Web/API): Most popular JavaScript-based runtimes provide compatible implementations.
- Runtime-specific APIs: Different runtimes provide their own APIs. For example, browsers such as Chrome and Firefox provide the [`document`](https://developer.mozilla.org/en-US/docs/Web/API/Document) DOM tree APIs, while server-side runtimes such as Node.js and Deno provide APIs for interacting with the operating system.

This chapter documents all APIs provided by the Rsvim editor.

## 1. ECMAScript Standard Built-in APIs

ECMAScript standard built-in APIs are defined by [ECMA-262](https://ecma-international.org/publications-and-standards/standards/ecma-262/) and implemented natively by the [QuickJS](https://github.com/quickjs-ng/quickjs/) engine embedded in Rsvim. These APIs are available as global objects without importing additional modules. Examples include [`globalThis`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/globalThis), [`encodeURI()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURI), [`decodeURI()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/decodeURI), [`Number`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number), and [`RegExp`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp).

For the complete built-in API reference, see [MDN | Standard built-in objects - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects).

## 2. Web Platform APIs

In addition to ECMAScript, most JavaScript-based runtimes implement a large number of web APIs, including browsers such as Chrome and Firefox, and server-side runtimes such as Node.js and Deno. You can find the full list of web APIs and interfaces on [MDN | Web APIs](https://developer.mozilla.org/en-US/docs/Web/API). The [WinterTC](https://wintertc.org/) community group defines the [Minimum Common Web Platform API](https://min-common-api.proposal.wintertc.org/) specification, which establishes a minimum set of standard web platform APIs for both browser and non-browser JavaScript runtimes.

Rsvim implements a subset of the Minimum Common Web Platform API. See the [Web API](00__web/README.md) reference for the supported APIs. Like ECMAScript built-in APIs, web APIs are available as global objects.

## 3. Rsvim APIs

Like Node.js and Deno, Rsvim provides a set of APIs that let scripts interact with both the editor and the operating system. These APIs are divided into two groups: editor APIs and general APIs.

### 3.1. Editor APIs

Editor APIs control the text editor itself, including buffers, commands, options, and syntax highlighting. Access them through the global [`Rsvim`](rsvim/namespaces/Rsvim) object, similar to the [`vim`](https://neovim.io/doc/user/lua.html#Lua) Lua global namespace in Neovim.

### 3.2. General APIs

General APIs are similar to a standard library in other programming languages. They provide supporting functionality such as file system access and child process management through the same global [`Rsvim`](rsvim/namespaces/Rsvim) object. Browser-specific APIs, such as DOM APIs, are not provided; web APIs shared across runtimes are covered by [Web Platform APIs](#2-web-platform-apis).

:::warning
Rsvim exposes its Rust-implemented APIs to JavaScript through the `__InternalRsvimGlobalObject` global object. Do not use `__InternalRsvimGlobalObject` directly. The `Rsvim` global object is a thin wrapper around it.
:::
