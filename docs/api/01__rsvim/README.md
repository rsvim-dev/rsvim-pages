---
title: Rsvim API
sidebar_position: 2
---

The `Rsvim` global object, it contains all the editor APIs:

- `Rsvim.buf`: Vim buffers, see buf.
- `Rsvim.cmd`: Ex commands, see cmd.
- `Rsvim.fs`: File system and file IO, see fs.
- `Rsvim.opt`: Editor options, see opt.
- `Rsvim.process`: Child process and editor process control, see process.
- `Rsvim.syn`: Tree-sitter syntax highlighting, see syn.

## Global Object

The global object.

<table>
<thead>
<tr>
<th>Namespace</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[Rsvim](namespaces/Rsvim/README.md)

</td>
<td>

The `Rsvim` global object.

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
