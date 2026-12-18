---
title: process API
sidebar_position: 8
---

The `Rsvim.process` object for child process and editor process control.

## Example

```javascript
const process = Rsvim.process;

const child = new process.Command("ls");
```

## Classes

### ChildProcess \{#childprocess\}

Child process spawned from command.

#### Accessors

##### execPath \{#execpath\}

###### Get Signature

```ts
get execPath(): string;
```

###### Returns

`string`

##### exitStatus \{#exitstatus\}

###### Get Signature

```ts
get exitStatus(): ChildProcessExitStatus | null | undefined;
```

Get child process exit status.

###### Example

```javascript
const child = new process.Command("ls").spawn();
await child.wait();
const exitStatus = child.exitStatus;
```

###### Returns

[`ChildProcessExitStatus`](#childprocessexitstatus-1) \| `null` \| `undefined`

It returns exit status if the child process is already finished, otherwise it returns `null`.

##### isDisposed \{#isdisposed\}

###### Get Signature

```ts
get isDisposed(): boolean;
```

Child process is already completed.

###### Example

```javascript
const child = new process.Command("ls").spawn();
{
  await using usedChild = child;
  cmd.echo(usedChild.isDisposed); // false
}
cmd.echo(usedChild.isDisposed); // true
```

###### Returns

`boolean`

##### options \{#options\}

###### Get Signature

```ts
get options(): CommandOptions;
```

###### Returns

[`CommandOptions`](#commandoptions-1)

##### stderr \{#stderr\}

###### Get Signature

```ts
get stderr(): 
  | ChildProcessReadableStream
  | null
  | undefined;
```

###### Returns

  \| [`ChildProcessReadableStream`](#childprocessreadablestream)
  \| `null`
  \| `undefined`

##### stdout \{#stdout\}

###### Get Signature

```ts
get stdout(): 
  | ChildProcessReadableStream
  | null
  | undefined;
```

###### Returns

  \| [`ChildProcessReadableStream`](#childprocessreadablestream)
  \| `null`
  \| `undefined`

#### Methods

##### \[asyncDispose\]() \{#asyncdispose\}

```ts
[asyncDispose](): Promise<void>;
```

Wait for the child process finish with `await using` API instead of `wait`.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`void`\>

It returns nothing.

##### wait() \{#wait\}

```ts
wait(): Promise<ChildProcessExitStatus>;
```

Wait for child process complete.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`ChildProcessExitStatus`](#childprocessexitstatus-1)\>

It returns a child process exit status.

###### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if the child process is already finished, or failed to wait.

###### Example

```javascript
try {
  const cmd = new process.Command("ls");
  const child = cmd.spawn();
  const output = await child.stdout.text();
  const exitStatus = await child.wait();
  cmd.echo(`"ls" command is completed successfully: ${exitStatus.success}.`);
} catch (e) {
  cmd.echo(`Failed to run "ls" command.`);
}
```

***

### ChildProcessReadableStream \{#childprocessreadablestream\}

Child process readable stream.

#### Methods

##### text() \{#text\}

```ts
text(): Promise<string>;
```

Read text from the stream.

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`string`\>

It returns the read text from child process stdio channel.

###### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if failed to read.

###### Example

```javascript
try {
  const cmd = new process.Command("ls");
  const child = cmd.spawn();
  const output = await child.stdout.text();
  cmd.echo(`"ls" command output:${output}`);
} catch (e) {
  cmd.echo(`Failed to run "ls" command.`);
}
```

***

### Command \{#command\}

The command that create a child process.

#### Constructors

##### Constructor

```ts
new Command(execPath, options?): Command;
```

###### Parameters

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

`execPath`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`CommandOptions`](#commandoptions-1)

</td>
</tr>
</tbody>
</table>

###### Returns

[`Command`](#command)

#### Accessors

##### execPath \{#execpath-1\}

###### Get Signature

```ts
get execPath(): string;
```

###### Returns

`string`

##### options \{#options-1\}

###### Get Signature

```ts
get options(): CommandOptions;
```

###### Returns

[`CommandOptions`](#commandoptions-1)

#### Methods

##### spawn() \{#spawn\}

```ts
spawn(): ChildProcess;
```

Spawn a child process.

###### Returns

[`ChildProcess`](#childprocess)

It returns a child process.

###### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if failed to spawn the child process.

###### Example

```javascript
try {
  const cmd = new process.Command("ls");
  const child = cmd.spawn();
} catch (e) {
  cmd.echo(`Failed to spawn child process: ${e}`);
}
```

## Type Aliases

### ChildProcessExitStatus \{#childprocessexitstatus-1\}

```ts
type ChildProcessExitStatus = object;
```

Child process exit status.

#### See

[process.ChildProcess](#childprocess)

#### Properties

##### exit? \{#exit\}

```ts
exit?: number;
```

Exit code.

##### signal? \{#signal\}

```ts
signal?: number;
```

Terminated by signal.

##### success \{#success\}

```ts
success: boolean;
```

Exit successfully.

***

### CommandOptions \{#commandoptions-1\}

```ts
type CommandOptions = object;
```

Command options when creating a child-process command.

#### See

[process.Command](#command)

#### Properties

##### args? \{#args\}

```ts
args?: string[];
```

Command arguments.

###### Default Value

`[]`

##### clearEnv? \{#clearenv\}

```ts
clearEnv?: boolean;
```

Whether to clear environment variables when the command creating a child-process.

###### Default Value

`false`

##### cwd? \{#cwd\}

```ts
cwd?: string;
```

Current working directory.

###### Default Value

`undefined`

##### detached? \{#detached\}

```ts
detached?: boolean;
```

Whether to detach spawned child process from current process (editor process).
This allows the spawned child process to continue running after current process exits.

###### Default Value

`false`

##### env? \{#env\}

```ts
env?: Record<string, string | undefined | null>;
```

Environment variables to pass to the child-process.

###### Default Value

`{}`

##### stderr? \{#stderr-1\}

```ts
stderr?: "piped" | "inherit" | "null";
```

How `stderr` of spawned child process should be handled.

###### Default Value

`piped`

##### stdin? \{#stdin\}

```ts
stdin?: "piped" | "inherit" | "null";
```

How `stdin` of spawned child process should be handled.

###### Default Value

`null`

##### stdout? \{#stdout-1\}

```ts
stdout?: "piped" | "inherit" | "null";
```

How `stdout` of spawned child process should be handled.

###### Default Value

`piped`

## Functions

### exit() \{#exit-1\}

```ts
function exit(exitCode?): void;
```

Exit editor.

:::tip
To ensure file system data safety, editor will wait for all the ongoing file write operations
to complete before actually exiting, however any new write requests will be rejected.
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

`exitCode?`

</td>
<td>

`number`

</td>
<td>

(Optional) The editor process exit with this exit code, by default with code `0`.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if `exitCode` is neither an integer nor `undefined`.

#### Example

```javascript
const process = Rsvim.process;

// Exit with default exit code `0`.
process.exit();

// Exit with error exit code `-1`.
process.exit(-1);
```
