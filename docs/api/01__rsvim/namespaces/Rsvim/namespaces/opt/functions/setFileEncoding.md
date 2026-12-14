```ts
function setFileEncoding(value): void;
```

Set the _file-encoding_ option.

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

`"utf-8"`

</td>
<td>

The _file-encoding_ option.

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
// Set the 'file-encoding' option.
opt.setFileEncoding("utf-8");
```
