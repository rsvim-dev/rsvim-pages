```ts
function loadParserSync(options): string[];
```

Load tree-sitter parsers synchronizely.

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

`options`

</td>
<td>

[`LoadParserOptions`](../type-aliases/LoadParserOptions.md)

</td>
<td>

Load options.

</td>
</tr>
</tbody>
</table>

## Returns

`string`[]

It returns all the loaded parser names.

## See

[loadParser](loadParser.md)

## Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if `options` is an invalid option, or failed to load.

## Example

```javascript
// Load `tree-sitter-c` parser synchronizely.
const parserNames = syn.loadParserSync({grammarPath: "./tree-sitter-c"});
cmd.echo(`Loaded parsers: ${parserNames}`);
```
