```ts
function getTabStop(): number;
```

Get the _tab-stop_ option. This option is also known as
[tab-size](https://developer.mozilla.org/en-US/docs/Web/CSS/tab-size).
Local to buffer.

This option changes how text is displayed.

Defines how many columns (on the terminal) used to display the
[horizontal tab](https://en.wikipedia.org/wiki/Tab_key) (ASCII `9`). This value should be between `[1,255]`.

## Returns

`number`

## Default Value

`8`

## Example

```javascript
// Get the 'tab-stop' option.
const value = opt.getTabStop();
```
