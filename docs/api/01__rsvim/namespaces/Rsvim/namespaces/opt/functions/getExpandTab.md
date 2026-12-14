```ts
function getExpandTab(): boolean;
```

Get the _expand-tab_ option. Local to buffer.

When in insert mode, inserts [spaces](https://en.wikipedia.org/wiki/Whitespace_character) (ASCII `32`)
instead of a [horizontal tab](https://en.wikipedia.org/wiki/Tab_key) (ASCII `9`).

See [getShiftWidth](getShiftWidth.md) to get the number of spaces when inserting.

## Returns

`boolean`

## Default Value

`false`

## Example

```javascript
// Get the 'expand-tab' option.
const value = opt.getExpandTab();
```
