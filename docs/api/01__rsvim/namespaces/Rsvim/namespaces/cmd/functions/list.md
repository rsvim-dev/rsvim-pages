```ts
function list(): string[];
```

List all registered ex command names.

:::warning
The builtin `js` command will not be listed here.
:::

## Returns

`string`[]

Returns all registered ex command names, except the `js` command.

## Example

```javascript
cmd.list().forEach((name) => {
  cmd.echo(`Command: ${name}`);
});
```
