---
title: opt API
sidebar_position: 6
---

The `Rsvim.opt` object for editor options. These options will change the editor's behavior
and suit user's personal habits.

There are 3 kinds of editor option:
- Global options: Options that are global that you use one value for all Rsvim component instances such
  as buffer, window, statusline, etc. When you change the option, it will take effect immediately and
  affect all existing instances.
- Local options: Options that only apply to one component instance, each instance has its own copy of
  this option, thus each can have its own value. This allow you to set an option in one instance, without
  modifying other instances.
- Global local options: Options that are global, and will be copy to a newly created Rsvim component
  instance. A global-local-option always has its corresponding local-option. When you change the option,
  it only will apply to the newly created instances, but cannot modify existing instances.

## Example

```javascript
const opt = Rsvim.opt;

opt.setWrap(true);
```

## Type Aliases

### FileEncodingOption \{#fileencodingoption\}

```ts
type FileEncodingOption = "utf-8";
```

#### See

[getFileEncoding](#getfileencoding)

***

### FileFormatOption \{#fileformatoption\}

```ts
type FileFormatOption = "dos" | "unix" | "mac";
```

#### See

[getFileFormat](#getfileformat)

## Functions

### getExpandTab() \{#getexpandtab\}

```ts
function getExpandTab(): boolean;
```

Get the _expand-tab_ option. Local to buffer.

When in insert mode, inserts [spaces](https://en.wikipedia.org/wiki/Whitespace_character) (ASCII `32`)
instead of a [horizontal tab](https://en.wikipedia.org/wiki/Tab_key) (ASCII `9`).

See [getShiftWidth](#getshiftwidth) to get the number of spaces when inserting.

#### Returns

`boolean`

#### Default Value

`false`

#### Example

```javascript
// Get the 'expand-tab' option.
const value = opt.getExpandTab();
```

***

### getFileEncoding() \{#getfileencoding\}

```ts
function getFileEncoding(): "utf-8";
```

Get the _file-encoding_ option. Local to buffer.

Sets the [character encoding](https://en.wikipedia.org/wiki/Character_encoding) for the file of this buffer.
This will determine which character encoding is used when RSVIM read/write a file from file system.

:::warning
For now, only **utf-8** encoding is supported.
:::

#### Returns

`"utf-8"`

#### Default Value

`"utf-8"`

#### Example

```javascript
// Get the 'file-encoding' option.
const value = opt.getFileEncoding();
```

***

### getFileFormat() \{#getfileformat\}

```ts
function getFileFormat(): "dos" | "unix" | "mac";
```

Get the _file-format_ option. Local to buffer.

Sets the [line end](https://en.wikipedia.org/wiki/Newline) for the buffer. There are 3 kinds of line end:
- `CRLF`: used by [Windows](https://www.microsoft.com/windows).
- `LF`: used by [Linux](https://en.wikipedia.org/wiki/Linux) and [Unix](https://en.wikipedia.org/wiki/Unix) (include [MacOS](https://www.apple.com/macos/)).
- `CR`: used by [classic MacOS](https://en.wikipedia.org/wiki/Classic_Mac_OS).

:::warning
Today's Mac also uses `LF` as line end, you should never use `CR` any more.
:::

For this option, it has below choices:
- `"dos"`: equivalent to `CRLF` line end.
- `"unix"`: equivalent to `LF` line end.
- `"mac"`: equivalent to `CR` line end.

#### Returns

`"dos"` \| `"unix"` \| `"mac"`

#### Default Value

`"dos"` for Windows/MS-DOS, `"unix"` for Linux/Unix/MacOS.

#### Example

```javascript
// Get the 'file-format' option.
const value = opt.getFileFormat();
```

***

### getFixEndOfLine() \{#getfixendofline\}

```ts
function getFixEndOfLine(): boolean;
```

Get the _fix-end-of-line_ option. Local to buffer.

WHen writing a file and this options is enabled, `EOL` (`LF`, `CR`, `CRLF`) at the end of file will be restored if missing. Disable this option if you want to preserve the situation from the original file.

#### Returns

`boolean`

#### See

[getFileFormat](#getfileformat)

#### Default Value

`true`

#### Example

```javascript
// Get the 'fix-end-of-line' option.
const value = opt.getFixEndOfLine();
```

***

### getLineBreak() \{#getlinebreak\}

```ts
function getLineBreak(): boolean;
```

Get the _line-break_ option. This options is also known as
[word wrap](https://en.wikipedia.org/wiki/Line_wrap_and_word_wrap). Local to window.

If `true`, Vim will wrap long lines by a word boundary rather than at the last character that fits on the screen.
It only affects the way the file is displayed, not its contents.

This option is not used when the [getWrap](#getwrap) option is `false`.

#### Returns

`boolean`

#### Default Value

`false`

#### Example

```javascript
// Get the 'lineBreak' option.
const value = opt.getLineBreak();
```

***

### getShiftWidth() \{#getshiftwidth\}

```ts
function getShiftWidth(): number;
```

Get the _shift-width_ option. Local to buffer.

When [getExpandTab](#getexpandtab) is `true`, the number of spaces that is used when inserts a
[horizontal tab](https://en.wikipedia.org/wiki/Tab_key) (ASCII `9`).

When [getExpandTab](#getexpandtab) is `false`, this option is not been used.

#### Returns

`number`

#### Default Value

`8`

#### Example

```javascript
// Get the 'shift-width' option.
const value = opt.getShiftWidth();
```

***

### getSyntaxParserLibPath() \{#getsyntaxparserlibpath\}

```ts
function getSyntaxParserLibPath(): string;
```

Get the _syntax-parser-lib-path_ option. Global option.

By default the syntax parser libs are stored in `${RSVIM_CONFIG_HOME}/.tree-sitter-parsers` folder. `${RSVIM_CONFIG_HOME}` is the configuration home for rsvim.

#### Returns

`string`

#### See

[Rsvim Configuration](https://rsvim.github.io/docs/manual/configuration)

#### Default Value

`${RSVIM_CONFIG_HOME}/.tree-sitter-parsers`

#### Example

```javascript
// Get the 'syntax-parser-lib-path' option.
const value = opt.getSyntaxParserLibPath();
```

***

### getTabStop() \{#gettabstop\}

```ts
function getTabStop(): number;
```

Get the _tab-stop_ option. This option is also known as
[tab-size](https://developer.mozilla.org/en-US/docs/Web/CSS/tab-size).
Local to buffer.

This option changes how text is displayed.

Defines how many columns (on the terminal) used to display the
[horizontal tab](https://en.wikipedia.org/wiki/Tab_key) (ASCII `9`). This value should be between `[1,255]`.

#### Returns

`number`

#### Default Value

`8`

#### Example

```javascript
// Get the 'tab-stop' option.
const value = opt.getTabStop();
```

***

### getWrap() \{#getwrap\}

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

The line will be broken in the middle of a word if necessary. See [getLineBreak](#getlinebreak)
to get the break at a word boundary.

#### Returns

`boolean`

#### Default Value

`true`

#### Example

```javascript
// Get the 'wrap' option.
const value = opt.getWrap();
```

***

### setExpandTab() \{#setexpandtab\}

```ts
function setExpandTab(value): void;
```

Set the _expand-tab_ option.

#### Parameters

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

`value`

</td>
<td>

`boolean`

</td>
<td>

The _expand-tab_ option.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if value is not a boolean.

#### Example

```javascript
// Set the 'expand-tab' option.
opt.setExpandTab(true);
```

***

### setFileEncoding() \{#setfileencoding\}

```ts
function setFileEncoding(value): void;
```

Set the _file-encoding_ option.

#### Parameters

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

`value`

</td>
<td>

`"utf-8"`

</td>
<td>

The _file-encoding_ option.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if value is an invalid option.

#### Example

```javascript
// Set the 'file-encoding' option.
opt.setFileEncoding("utf-8");
```

***

### setFileFormat() \{#setfileformat\}

```ts
function setFileFormat(value): void;
```

Set the _file-format_ option.

#### Parameters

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

`value`

</td>
<td>

`"dos"` \| `"unix"` \| `"mac"`

</td>
<td>

The _file-format_ option.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if value is an invalid option.

#### Example

```javascript
// Set the 'file-format' option.
opt.setFileFormat("unix");
```

***

### setFixEndOfLine() \{#setfixendofline\}

```ts
function setFixEndOfLine(value): void;
```

Set the _fix-end-of-line_ option.

#### Parameters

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

`value`

</td>
<td>

`boolean`

</td>
<td>

The _fix-end-of-line_ option.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if value is not a boolean.

#### Example

```javascript
// Set the 'fix-end-of-line' option.
opt.setFixEndOfLine(false);
```

***

### setLineBreak() \{#setlinebreak\}

```ts
function setLineBreak(value): void;
```

Set the _line-break_ option.

#### Parameters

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

`value`

</td>
<td>

`boolean`

</td>
<td>

The _line-break_ option.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if value is not a boolean.

#### Example

```javascript
// Set the 'lineBreak' option.
opt.setLineBreak(true);
```

***

### setShiftWidth() \{#setshiftwidth\}

```ts
function setShiftWidth(value): void;
```

Set the _shift-width_ option. It only accepts an integer between `[1,255]`, if the value is out of range, it will be bound to this range.

#### Parameters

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

`value`

</td>
<td>

`number`

</td>
<td>

The _shift-width_ option.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if value is not an integer.

#### Example

```javascript
// Set the 'shift-width' option.
opt.setShiftWidth(4);
```

***

### setSyntaxParserLibPath() \{#setsyntaxparserlibpath\}

```ts
function setSyntaxParserLibPath(value): void;
```

Set the _syntax-parser-lib-path_ option. It only accepts a string which represents the file path on your local machine, which is used to save all compiled tree-sitter parser dynamic libraries.

#### Parameters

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

`value`

</td>
<td>

`string`

</td>
<td>

The _syntax-parser-lib-path_ option.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if value is not a string.

#### Example

```javascript
// Set the 'syntax-parser-lib-path' option.
opt.setSyntaxParserLibPath(".");
```

***

### setTabStop() \{#settabstop\}

```ts
function setTabStop(value): void;
```

Set the _tab-stop_ option. It only accepts an integer between `[1,255]`, if the value is out of range, it will be bound to this range.

#### Parameters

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

`value`

</td>
<td>

`number`

</td>
<td>

The _tab-stop_ option.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if value is not an integer.

#### Example

```javascript
// Set the 'tab-stop' option.
opt.setTabStop(4);
```

***

### setWrap() \{#setwrap\}

```ts
function setWrap(value): void;
```

Set the _wrap_ option.

#### Parameters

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

`value`

</td>
<td>

`boolean`

</td>
<td>

The _wrap_ option.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if value is not a boolean.

#### Example

```javascript
// Set the 'wrap' option.
opt.setWrap(true);
```
