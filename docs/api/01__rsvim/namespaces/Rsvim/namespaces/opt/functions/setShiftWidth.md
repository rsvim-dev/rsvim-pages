```ts
function setShiftWidth(value): void;
```

Set the _shift-width_ option. It only accepts an integer between `[1,255]`, if the value is out of range, it will be bound to this range.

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

`number`

</td>
<td>

The _shift-width_ option.

</td>
</tr>
</tbody>
</table>

## Returns

`void`

## Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if value is not an integer.

## Example

```javascript
// Set the 'shift-width' option.
opt.setShiftWidth(4);
```
