```ts
function getLineBreak(): boolean;
```

Get the _line-break_ option. This options is also known as
[word wrap](https://en.wikipedia.org/wiki/Line_wrap_and_word_wrap). Local to window.

If `true`, Vim will wrap long lines by a word boundary rather than at the last character that fits on the screen.
It only affects the way the file is displayed, not its contents.

This option is not used when the [getWrap](getWrap.md) option is `false`.

## Returns

`boolean`

## Default Value

`false`

## Example

```javascript
// Get the 'lineBreak' option.
const value = opt.getLineBreak();
```
