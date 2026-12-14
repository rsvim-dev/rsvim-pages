```ts
function getShiftWidth(): number;
```

Get the _shift-width_ option. Local to buffer.

When [getExpandTab](getExpandTab.md) is `true`, the number of spaces that is used when inserts a
[horizontal tab](https://en.wikipedia.org/wiki/Tab_key) (ASCII `9`).

When [getExpandTab](getExpandTab.md) is `false`, this option is not been used.

## Returns

`number`

## Default Value

`8`

## Example

```javascript
// Get the 'shift-width' option.
const value = opt.getShiftWidth();
```
