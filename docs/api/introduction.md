---
sidebar_position: 1
---

# Introduction

Most general-purpose scripting languages, such as [Python](https://www.python.org/), ship built-in types, classes, functions (for example, [`len`](https://docs.python.org/3/library/functions.html#len)), and a standard library (for example, [`datetime`](https://docs.python.org/3/library/datetime.html#module-datetime)) with their interpreters. JavaScript runtimes play a similar role. The JavaScript language is defined by the [ECMA-262](https://ecma-international.org/publications-and-standards/standards/ecma-262/) standard and implemented by engines such as [QuickJS](https://github.com/quickjs-ng/quickjs/). A JavaScript runtime adds host-provided APIs, schedules asynchronous tasks, and fills in other gaps. The host-provided APIs mainly include:

- [Web Platform APIs](https://developer.mozilla.org/en-US/docs/Web/API): APIs standardized for the web platform and exposed on `globalThis` by many JavaScript runtimes.
- Runtime-specific APIs: APIs provided by a particular runtime. For example, browsers such as Chrome and Firefox provide the [`document`](https://developer.mozilla.org/en-US/docs/Web/API/Document) DOM API, while server-side runtimes such as Node.js and Deno provide operating-system APIs.

This chapter documents the APIs provided by the Rsvim editor.

## 1. ECMAScript Standard Built-in APIs

ECMAScript standard built-in APIs are defined by [ECMA-262](https://ecma-international.org/publications-and-standards/standards/ecma-262/) and implemented natively by the [QuickJS](https://github.com/quickjs-ng/quickjs/) engine embedded in Rsvim. They are available globally without importing additional modules. Examples include [`globalThis`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/globalThis), [`encodeURI()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURI), [`decodeURI()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/decodeURI), [`Number`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number), and [`RegExp`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp).

For the complete built-in API reference, see [MDN | Standard built-in objects - JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects).

## 2. Web APIs

In addition to ECMAScript, most JavaScript runtimes implement a large number of Web Platform APIs, including browsers such as Chrome and Firefox and server-side runtimes such as Node.js and Deno. See [MDN | Web APIs](https://developer.mozilla.org/en-US/docs/Web/API) for the full list of Web Platform APIs and interfaces. The [WinterTC](https://wintertc.org/) technical committee (Ecma TC55) publishes the [Minimum common web API](https://min-common-api.proposal.wintertc.org/) standard, which defines a common subset of Web Platform APIs for JavaScript runtimes to implement for interoperability with the web.

Rsvim implements a subset of the Minimum common web API. Currently supported APIs include `TextEncoder`, `TextDecoder`, timers, `queueMicrotask`, and `reportError`. See the [Web API](reference/00__web/index.md) reference for the complete list. Web Platform APIs are host-provided APIs exposed on the global object (`globalThis`).

## 3. Rsvim APIs

Like Node.js and Deno, Rsvim provides a set of APIs that let scripts interact with both the editor and the operating system. These APIs are divided into two groups: editor APIs and general APIs.

### 3.1. Editor APIs

Editor APIs control the text editor itself, including buffers, commands, options, and syntax highlighting. Access them through the global [`Rsvim`](reference/01__rsvim/index.md) object, similar to the [`vim`](https://neovim.io/doc/user/lua.html#Lua) Lua global namespace in Neovim.

### 3.2. General APIs

General APIs are similar to a standard library in other programming languages. They provide supporting functionality such as file system access and child process management through the same global [`Rsvim`](reference/01__rsvim/index.md) object. Browser-only APIs, such as DOM APIs, are not provided. The shared Web Platform APIs are documented above in [Web Platform APIs](#2-web-apis).

:::warning
Rsvim exposes its Rust-implemented APIs to JavaScript through the `__InternalRsvimGlobalObject` global object. Do not use `__InternalRsvimGlobalObject` directly. The `Rsvim` global object is a thin wrapper around it.
:::
