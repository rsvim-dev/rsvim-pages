The `Rsvim` global object.

## Example

```javascript
const bufId = Rsvim.buf.current();

// Or create an alias to 'Rsvim.buf'.
const buf = Rsvim.buf;
const bufId = buf.current();
```

## Editor APIs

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

[buf](namespaces/buf/README.md)

</td>
<td>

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

[cmd](namespaces/cmd/README.md)

</td>
<td>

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

[opt](namespaces/opt/README.md)

</td>
<td>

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

[syn](namespaces/syn/README.md)

</td>
<td>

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
<th>Namespace</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[fs](namespaces/fs/README.md)

</td>
<td>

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

[process](namespaces/process/README.md)

</td>
<td>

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
