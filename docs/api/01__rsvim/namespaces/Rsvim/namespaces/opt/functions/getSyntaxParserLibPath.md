```ts
function getSyntaxParserLibPath(): string;
```

Get the _syntax-parser-lib-path_ option. Global option.

By default the syntax parser libs are stored in `${RSVIM_CONFIG_HOME}/.tree-sitter-parsers` folder. `${RSVIM_CONFIG_HOME}` is the configuration home for rsvim.

## Returns

`string`

## See

[Rsvim Configuration](https://rsvim.github.io/docs/manual/configuration)

## Default Value

`${RSVIM_CONFIG_HOME}/.tree-sitter-parsers`

## Example

```javascript
// Get the 'syntax-parser-lib-path' option.
const value = opt.getSyntaxParserLibPath();
```
