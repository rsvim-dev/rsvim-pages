The `Rsvim.process` object for child process and editor process control.

## Example

```javascript
const process = Rsvim.process;

const child = new process.Command("ls");
```

## Classes

<table>
<thead>
<tr>
<th>Class</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[ChildProcess](classes/ChildProcess.md)

</td>
<td>

Child process spawned from command.

</td>
</tr>
<tr>
<td>

[ChildProcessReadableStream](classes/ChildProcessReadableStream.md)

</td>
<td>

Child process readable stream.

</td>
</tr>
<tr>
<td>

[Command](classes/Command.md)

</td>
<td>

The command that create a child process.

</td>
</tr>
</tbody>
</table>

## Type Aliases

<table>
<thead>
<tr>
<th>Type Alias</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[ChildProcessExitStatus](type-aliases/ChildProcessExitStatus.md)

</td>
<td>

Child process exit status.

**See**

[process.ChildProcess](classes/ChildProcess.md)

</td>
</tr>
<tr>
<td>

[CommandOptions](type-aliases/CommandOptions.md)

</td>
<td>

Command options when creating a child-process command.

**See**

[process.Command](classes/Command.md)

</td>
</tr>
</tbody>
</table>

## Functions

<table>
<thead>
<tr>
<th>Function</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[exit](functions/exit.md)

</td>
<td>

Exit editor.

:::tip
To ensure file system data safety, editor will wait for all the ongoing file write operations
to complete before actually exiting, however any new write requests will be rejected.
:::

**Throws**

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if `exitCode` is neither an integer nor `undefined`.

**Example**

```javascript
const process = Rsvim.process;

// Exit with default exit code `0`.
process.exit();

// Exit with error exit code `-1`.
process.exit(-1);
```

</td>
</tr>
</tbody>
</table>
