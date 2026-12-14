```ts
function setSyntaxParserLibPath(value): void;
```

Set the _syntax-parser-lib-path_ option. It only accepts a string which represents the file path on your local machine, which is used to save all compiled tree-sitter parser dynamic libraries.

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

`string`

</td>
<td>

The _syntax-parser-lib-path_ option.

</td>
</tr>
</tbody>
</table>

## Returns

`void`

## Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if value is not a string.

## Example

```javascript
// Set the 'syntax-parser-lib-path' option.
opt.setSyntaxParserLibPath(".");
```
