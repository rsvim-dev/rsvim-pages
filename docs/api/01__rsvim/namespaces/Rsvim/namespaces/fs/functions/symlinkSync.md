```ts
function symlinkSync(
   oldpath, 
   newpath, 
   options?
): void;
```

Sync version of [symlink](symlink.md).

## Parameters

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`oldpath`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

`newpath`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

`"file"` \| `"dir"` \| `"junction"`

</td>
</tr>
</tbody>
</table>

## Returns

`void`

## Example

```javascript
try {
  // Linux
  fs.symlinkSync("README.md", "linked-README.md");
  // Windows
  fs.symlinkSync("README.md", "linked-README.md", "junction");
  cmd.echo(`Created symbolic link "linked-README.md" pointing to "README.md"`);
} catch (e) {
  cmd.echo(`Failed to create symbolic link pointing to "README.md": ${e}`);
}
```
