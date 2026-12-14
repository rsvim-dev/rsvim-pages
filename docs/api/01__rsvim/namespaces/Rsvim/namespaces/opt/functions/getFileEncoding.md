```ts
function getFileEncoding(): "utf-8";
```

Get the _file-encoding_ option. Local to buffer.

Sets the [character encoding](https://en.wikipedia.org/wiki/Character_encoding) for the file of this buffer.
This will determine which character encoding is used when RSVIM read/write a file from file system.

:::warning
For now, only **utf-8** encoding is supported.
:::

## Returns

`"utf-8"`

## Default Value

`"utf-8"`

## Example

```javascript
// Get the 'file-encoding' option.
const value = opt.getFileEncoding();
```
