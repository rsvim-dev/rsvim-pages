## Editor APIs

<table>
<thead>
<tr>
<th>Module</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[buf](buf.md)

</td>
<td>

---
title: buf API
sidebar_position: 7
---

The `Rsvim.buf` object for Vim buffers.

**Example**

```javascript
const buf = Rsvim.buf;

const bufId = buf.current();
```

</td>
</tr>
<tr>
<td>

[cmd](cmd.md)

</td>
<td>

---
title: cmd API
sidebar_position: 4
---

The `Rsvim.cmd` object for Ex commands.

**Example**

```javascript
const cmd = Rsvim.cmd;

cmd.echo("Hello, rsvim!");
```

</td>
</tr>
<tr>
<td>

[opt](opt.md)

</td>
<td>

---
title: opt API
sidebar_position: 6
---

The `Rsvim.opt` object for editor options. These options will change the editor's behavior
and suit user's personal habits.

There are 3 kinds of editor option:
- Global options: Options that are global that you use one value for all Rsvim component instances such
  as buffer, window, statusline, etc. When you change the option, it will take effect immediately and
  affect all existing instances.
- Local options: Options that only apply to one component instance, each instance has its own copy of
  this option, thus each can have its own value. This allow you to set an option in one instance, without
  modifying other instances.
- Global local options: Options that are global, and will be copy to a newly created Rsvim component
  instance. A global-local-option always has its corresponding local-option. When you change the option,
  it only will apply to the newly created instances, but cannot modify existing instances.

**Example**

```javascript
const opt = Rsvim.opt;

opt.setWrap(true);
```

</td>
</tr>
<tr>
<td>

[syn](syn.md)

</td>
<td>

---
title: syn API
sidebar_position: 9
---

The `Rsvim.syn` object for tree-sitter syntax highlighting.

**Example**

```javascript
const syn = Rsvim.syn;

await syn.loadParser({ grammarPath: "./tree-sitter-c" });
```

</td>
</tr>
</tbody>
</table>

## General APIs

<table>
<thead>
<tr>
<th>Module</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[fs](fs.md)

</td>
<td>

---
title: fs API
sidebar_position: 5
---

The `Rsvim.fs` object for file system and file IO.

**Example**

```javascript
const fs = Rsvim.fs;

const file = await fs.open("README.md");
```

</td>
</tr>
<tr>
<td>

[process](process.md)

</td>
<td>

---
title: process API
sidebar_position: 8
---

The `Rsvim.process` object for child process and editor process control.

**Example**

```javascript
const process = Rsvim.process;

const child = new process.Command("ls");
```

</td>
</tr>
</tbody>
</table>

## Other

<table>
<thead>
<tr>
<th>Module</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[00\_\_web](00__web/index.md)

</td>
<td>

---
title: Web API
sidebar_position: 3
---

The [globalThis](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/globalThis) global object, compatible with [WinterTC](https://min-common-api.proposal.wintertc.org/) web platform APIs.

**See**

[MDN - Web APIs](https://developer.mozilla.org/docs/Web/API).

</td>
</tr>
<tr>
<td>

[01\_\_rsvim](01__rsvim.md)

</td>
<td>

---
title: Rsvim API
sidebar_position: 2
---

The `Rsvim` global object, it contains all the editor APIs:

- `Rsvim.buf`: Vim buffers, see [buf](buf.md).
- `Rsvim.cmd`: Ex commands, see [cmd](cmd.md).
- `Rsvim.fs`: File system and file IO, see [fs](fs.md).
- `Rsvim.opt`: Editor options, see [opt](opt.md).
- `Rsvim.process`: Child process and editor process control, see [process](process.md).
- `Rsvim.syn`: Tree-sitter syntax highlighting, see [syn](syn.md).

**Example**

```javascript
const bufId = Rsvim.buf.current();

// Or create an alias to 'Rsvim.buf'.
const buf = Rsvim.buf;
const bufId = buf.current();
```

</td>
</tr>
</tbody>
</table>
