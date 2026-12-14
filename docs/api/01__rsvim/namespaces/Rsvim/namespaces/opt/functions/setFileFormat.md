```ts
function setFileFormat(value): void;
```

Set the _file-format_ option.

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

`value`

</td>
<td>

`"dos"` \| `"unix"` \| `"mac"`

</td>
<td>

The _file-format_ option.

</td>
</tr>
</tbody>
</table>

## Returns

`void`

## Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if value is an invalid option.

## Example

```javascript
// Set the 'file-format' option.
opt.setFileFormat("unix");
```
