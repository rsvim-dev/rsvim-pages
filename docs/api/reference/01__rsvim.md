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

## Example

```javascript
const bufId = Rsvim.buf.current();

// Or create an alias to 'Rsvim.buf'.
const buf = Rsvim.buf;
const bufId = buf.current();
```
