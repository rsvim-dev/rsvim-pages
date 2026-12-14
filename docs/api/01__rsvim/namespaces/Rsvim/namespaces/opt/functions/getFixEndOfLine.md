```ts
function getFixEndOfLine(): boolean;
```

Get the _fix-end-of-line_ option. Local to buffer.

WHen writing a file and this options is enabled, `EOL` (`LF`, `CR`, `CRLF`) at the end of file will be restored if missing. Disable this option if you want to preserve the situation from the original file.

## Returns

`boolean`

## See

[getFileFormat](getFileFormat.md)

## Default Value

`true`

## Example

```javascript
// Get the 'fix-end-of-line' option.
const value = opt.getFixEndOfLine();
```
