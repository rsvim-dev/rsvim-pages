```ts
function getWrap(): boolean;
```

Get the _wrap_ option. This option is also known as
[line wrap](https://en.wikipedia.org/wiki/Line_wrap_and_word_wrap). Local to window.

This option changes how text is displayed.

When `true`, lines longer than the width of the window will wrap and
displaying continues on the next line. When `false` lines will not wrap
and only part of long lines will be displayed. When the cursor is
moved to a part that is not shown, the screen will scroll horizontally.

The line will be broken in the middle of a word if necessary. See [getLineBreak](getLineBreak.md)
to get the break at a word boundary.

## Returns

`boolean`

## Default Value

`true`

## Example

```javascript
// Get the 'wrap' option.
const value = opt.getWrap();
```
