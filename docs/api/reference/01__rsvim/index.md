---
title: Rsvim API
sidebar_position: 2
---

The `Rsvim` global object provides access to the editor APIs.

## Example

```javascript
const bufId = Rsvim.buf.current();
if (bufId !== undefined) {
  Rsvim.cmd.echo(String(bufId));
}
```

## Namespaces

- [buf](namespaces/buf.md)
- [cmd](namespaces/cmd.md)
- [events](namespaces/events.md)
- [fs](namespaces/fs.md)
- [opt](namespaces/opt.md)
- [process](namespaces/process.md)
- [syn](namespaces/syn.md)
