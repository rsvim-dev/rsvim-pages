```ts
function exit(exitCode?): void;
```

Exit editor.

:::tip
To ensure file system data safety, editor will wait for all the ongoing file write operations
to complete before actually exiting, however any new write requests will be rejected.
:::

## Parameters

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`exitCode?`

</td>
<td>

`number`

</td>
<td>

(Optional) The editor process exit with this exit code, by default with code `0`.

</td>
</tr>
</tbody>
</table>

## Returns

`void`

## Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if `exitCode` is neither an integer nor `undefined`.

## Example

```javascript
const process = Rsvim.process;

// Exit with default exit code `0`.
process.exit();

// Exit with error exit code `-1`.
process.exit(-1);
```
