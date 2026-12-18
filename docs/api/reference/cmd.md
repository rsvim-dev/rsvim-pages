---
title: cmd API
sidebar_position: 4
---

The `Rsvim.cmd` object for Ex commands.

## Example

```javascript
const cmd = Rsvim.cmd;

cmd.echo("Hello, rsvim!");
```

## Type Aliases

### CommandAttributes \{#commandattributes\}

```ts
type CommandAttributes = object;
```

Command attributes.

#### See

[cmd.create](#create)

#### Properties

##### bang? \{#bang\}

```ts
bang?: boolean;
```

Whether the command can take a `!` modifier, for example: `:w!`, `:qall!`.

###### Default Value

`false`
,

##### nargs? \{#nargs\}

```ts
nargs?: "0" | "1" | "*" | "+" | "?";
```

Whether The command can take any arguments, and how many it can take:

- `0`: No arguments are allowed.
- `1`: Exactly 1 argument is required.
- `*`: Any number of arguments are allowed, i.e. 0, 1 or more.
- `?`: 0 or 1 arguments are allowed.
- `+`: At least 1 arguments are required.

###### Default Value

`0`
,

***

### CommandCallback \{#commandcallback\}

```ts
type CommandCallback = (ctx) => 
  | void
| Promise<void>;
```

Command callback function, the backend logic that implements a user ex command.

Note: The callback function can be either sync or async.

It accepts a `ctx` parameter that indicates runtime information when the command is executed.

#### Parameters

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`ctx`

</td>
<td>

[`CommandContext`](#commandcontext)

</td>
</tr>
</tbody>
</table>

#### Returns

  \| `void`
  \| [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`void`\>

#### See

 - [cmd.create](#create)
 - [cmd.CommandContext](#commandcontext)
,

***

### CommandContext \{#commandcontext\}

```ts
type CommandContext = object;
```

Command runtime context.

When a command is been execute, runtime information will be passed to the command callback function.

#### Properties

##### args \{#args\}

```ts
args: string[];
```

Arguments that are passed to the command when executed.

##### bang \{#bang-1\}

```ts
bang: boolean;
```

Whether the command is executed with a bang "!".

##### currentBufferId \{#currentbufferid\}

```ts
currentBufferId: number;
```

Current buffer ID when the command is executed.

##### currentWindowId \{#currentwindowid\}

```ts
currentWindowId: number;
```

Current window ID when the command is executed.

***

### CommandDefinition \{#commanddefinition\}

```ts
type CommandDefinition = object;
```

Command definition.

#### Properties

##### attributes \{#attributes\}

```ts
attributes: CommandAttributes;
```

##### callback \{#callback\}

```ts
callback: CommandCallback;
```

##### name \{#name\}

```ts
name: string;
```

##### options \{#options\}

```ts
options: CommandOptions;
```

***

### CommandOptions \{#commandoptions\}

```ts
type CommandOptions = object;
```

Command options when creating a command.

#### See

[cmd.create](#create)

#### Properties

##### alias? \{#alias\}

```ts
alias?: string;
```

Command alias, i.e. short name.

For example, the `w` is alias for `write`.

###### Default Value

`undefined`

##### force? \{#force\}

```ts
force?: boolean;
```

Whether force override the command if there's already an existing one.

###### Default Value

`true`

## Functions

### create() \{#create\}

```ts
function create(
   name, 
   callback, 
   attributes?, 
   options?
): CommandDefinition | undefined;
```

Create a ex command with a callback function.

:::warning
The builtin command `js` cannot be override.
:::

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

`name`

</td>
<td>

`string`

</td>
<td>

Command name that is going to create. Only letters (`a-z` and `A-Z`), digits (`0-9`), underscore (`_`) and exclamation (`!`) are allowed in a command name. Command name must not begin with a digit.

</td>
</tr>
<tr>
<td>

`callback`

</td>
<td>

[`CommandCallback`](#commandcallback)

</td>
<td>

Callback function that implements the command. It accepts an `ctx` parameter that contains all the information when user is running it.

</td>
</tr>
<tr>
<td>

`attributes?`

</td>
<td>

[`CommandAttributes`](#commandattributes)

</td>
<td>

(Optional) Attributes that control the command behavior, by default is `{bang:false, nargs:"0"}`.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`CommandOptions`](#commandoptions)

</td>
<td>

(Optional) Options that control how the command is created, by default is `{force:true}`.

</td>
</tr>
</tbody>
</table>

#### Returns

[`CommandDefinition`](#commanddefinition) \| `undefined`

It returns `undefined` is the command is newly created. Or it returns a command definition that was defined previously.

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if any parameters are invalid, or the command name or alias already exists and the `force` option is not set to override it forcibly.

#### Example

```javascript
const buf = Rsvim.buf;
const fs = Rsvim.fs;

async function write(ctx: cmd.CommandContext): void {
  try {
    const bytes = buf.writeSync(ctx.currentBufferId);

    // Call other async APIs
    const file = await fs.open("message.txt");
    const buffer = new Uint8Array(100);
    const read = await file.read(buffer);
    const message = new TextDecoder().decode(buffer);

    cmd.echo(`Buffer ${bufId} has been saved, ${bytes} bytes written with message: ${message}`);
  } catch (e) {
    cmd.echo(`Error: failed to save buffer ${bufId}, exception: ${e}`);
  }
}
cmd.create("write", write);
```

***

### echo() \{#echo\}

```ts
function echo(message): void;
```

Echo message to the command-line.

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

`message`

</td>
<td>

`any`

</td>
<td>

It accepts string and other primitive types, except `null` and `undefined`.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if the parameter is `null` or `undefined` or no parameter provided.

#### Example

```javascript
cmd.echo("Hello Rsvim!");
```

***

### get() \{#get\}

```ts
function get(name): CommandDefinition | undefined;
```

Get ex command definition by name.

:::warning
The builtin `js` command cannot be get.
:::

#### Parameters

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`name`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

#### Returns

[`CommandDefinition`](#commanddefinition) \| `undefined`

Returns command definition by its name, except the `js` command.

#### Example

```javascript
const def = cmd.get("write");
cmd.echo(`Command: ${def.name}`);
```

***

### list() \{#list\}

```ts
function list(): string[];
```

List all registered ex command names.

:::warning
The builtin `js` command will not be listed here.
:::

#### Returns

`string`[]

Returns all registered ex command names, except the `js` command.

#### Example

```javascript
cmd.list().forEach((name) => {
  cmd.echo(`Command: ${name}`);
});
```

***

### remove() \{#remove\}

```ts
function remove(name): CommandDefinition | undefined;
```

Remove an ex command by name.

:::warning
The builtin command `js` cannot be removed.
:::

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

`name`

</td>
<td>

`string`

</td>
<td>

The command name to be removed.

</td>
</tr>
</tbody>
</table>

#### Returns

[`CommandDefinition`](#commanddefinition) \| `undefined`

Returns the removed [cmd.CommandDefinition](#commanddefinition), or `undefined` if no command is been removed.

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if name is not a string.

#### Example

```javascript
cmd.list().forEach((cmd) => {
  // Remove all registered commands.
  cmd.remove(cmd.name);
});
```
