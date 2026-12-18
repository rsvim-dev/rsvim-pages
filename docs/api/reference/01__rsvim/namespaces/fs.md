---
title: fs
---

The `Rsvim.fs` object for file system and file IO.

## Example

```javascript
const fs = Rsvim.fs;

const file = await fs.open("README.md");
```

## Classes

### File \{#file\}

The File object that access to an open file on filesystem.

#### See

[fs.open](#open)

#### Accessors

##### isDisposed \{#isdisposed\}

###### Get Signature

```ts
get isDisposed(): boolean;
```

File is already been closed.

###### Example

```javascript
const file = await fs.open("README.md");
if (!file.isDisposed()) {
  file.close();
}
```

###### Returns

`boolean`

#### Methods

##### \[dispose\]() \{#dispose\}

```ts
[dispose](): void;
```

Close the file with `using` API instead of `close`.

###### Returns

`void`

###### Example

```javascript
using file = await fs.open("README.md");
// do work with the `file` object
```

###### See

[close](#close)

##### close() \{#close\}

```ts
close(): void;
```

Close the file.

###### Returns

`void`

###### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if the file is already been closed.

###### Example

```javascript
const file = await fs.open("README.md");
// do work with the `file` object
file.close();

// Or

using file = await fs.open("README.md");
// do work with the `file` object
```

##### read() \{#read\}

```ts
read(buf): Promise<number>;
```

Read a file into a buffer.

:::warning
It is not guaranteed that the full buffer will be read in a single call.
:::

###### Parameters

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

`buf`

</td>
<td>

[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)

</td>
<td>

Read bytes into buffer.

</td>
</tr>
</tbody>
</table>

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`number`\>

It resolves to either the number of bytes read during the operation or `0`(EOF) if there was no more to read.

###### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if buf is not a Uint8Array, or the file is already closed.

###### Example

```javascript
using file = await fs.open("README.md");
const buf = new Uint8Array(100);
const n = await file.read(buf); // read 11 bytes
const text = new TextDecoder().decode(buf); // decode into UTF-8 string "hello world"
```

##### readSync() \{#readsync\}

```ts
readSync(buf): number;
```

Sync version of [read](#read).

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

`buf`

</td>
<td>

[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)

</td>
</tr>
</tbody>
</table>

###### Returns

`number`

###### Example

```javascript
using file = await fs.open("README.md");
const buf = new Uint8Array(100);
const n = file.readSync(buf); // read 11 bytes
const text = new TextDecoder().decode(buf); // decode into UTF-8 string "hello world"
```

##### write() \{#write\}

```ts
write(buf): Promise<number>;
```

Write a buffer into a file.

:::warning
It is not guaranteed that the full buffer will be written in a single call.
:::

###### Parameters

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

`buf`

</td>
<td>

[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)

</td>
<td>

Read bytes into buffer.

</td>
</tr>
</tbody>
</table>

###### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`number`\>

It resolves to either the number of bytes written during the operation or `0` if there was nothing to write.

###### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if buf is not a Uint8Array, or the file is already closed.

###### Example

```javascript
using file = await fs.open("README.md", {write:true,create:true});
const buf = new TextEncoder().encode("hello world");
const n = await file.write(buf); // write 11 bytes
```

##### writeSync() \{#writesync\}

```ts
writeSync(buf): number;
```

Sync version of [write](#write).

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

`buf`

</td>
<td>

[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)

</td>
</tr>
</tbody>
</table>

###### Returns

`number`

###### Example

```javascript
using file = await fs.open("README.md", {write:true,create:true});
const buf = new TextEncoder().encode("hello world");
const n = file.writeSync(buf); // write 11 bytes
```

## Type Aliases

### DirEntry \{#direntry\}

```ts
type DirEntry = object;
```

Directory entry returned from [fs.readDir](#readdir) and [fs.readDirSync](#readdirsync).

#### Properties

##### fileName \{#filename\}

```ts
fileName: string;
```

File name.

##### isDir \{#isdir\}

```ts
isDir: boolean;
```

Whether it is a directory.

##### isFile \{#isfile\}

```ts
isFile: boolean;
```

Whether it is a normal file.

##### isSymlink \{#issymlink\}

```ts
isSymlink: boolean;
```

Whether it is a symbolic link.

***

### FileInfo \{#fileinfo\}

```ts
type FileInfo = object;
```

File information.

#### Properties

##### accessed? \{#accessed\}

```ts
accessed?: Date;
```

Last access time of the file.

The value can be `undefined` if failed to get this information.

##### atime? \{#atime\}

```ts
atime?: number;
```

Last access time of the file, in seconds since Unix Epoch, Unix only.

##### atimeNsec? \{#atimensec\}

```ts
atimeNsec?: number;
```

Last access time of the file, in nanoseconds since `atime`, Unix only.

##### blksize? \{#blksize\}

```ts
blksize?: number;
```

The block size for filesystem IO, Unix only.

##### blocks? \{#blocks\}

```ts
blocks?: number;
```

The number of blocks allocated to the file, in 512-byte units, Unix only.

Please note that this may be smaller than `st_size / 512` when the file has holes.

##### created? \{#created\}

```ts
created?: Date;
```

Creation time of the file.

The value can be `undefined` if failed to get this information.

##### creationTime? \{#creationtime\}

```ts
creationTime?: number;
```

The `ftCreationTime` value of the file, Windows only.

The value is equivalent to a [FILETIME](https://learn.microsoft.com/en-us/windows/win32/api/minwinbase/ns-minwinbase-filetime) struct, which represents the number of 100-nanosecond intervals since January 1, 1601 (UTC).

##### ctime? \{#ctime\}

```ts
ctime?: number;
```

Last status change time of the file, in seconds since Unix Epoch, Unix only.

##### ctimeNsec? \{#ctimensec\}

```ts
ctimeNsec?: number;
```

Last status change time of the file, in nanoseconds since `ctime`, Unix only.

##### dev? \{#dev\}

```ts
dev?: number;
```

The ID of the device containing the file, Unix only.

##### fileAttributes? \{#fileattributes\}

```ts
fileAttributes?: number;
```

The `dwFileAttributes` value of the file, Windows only.

For possible values and their descriptions, see [File Attribute Constants](https://learn.microsoft.com/en-us/windows/win32/fileio/file-attribute-constants) in the Windows Dev Center.

##### fileSize? \{#filesize\}

```ts
fileSize?: number;
```

The `nFileSize` value of the file, Windows only.

The value doesn't have meaning for directories.

##### gid? \{#gid\}

```ts
gid?: number;
```

The group ID of the owner of the file, Unix only.

##### ino? \{#ino\}

```ts
ino?: number;
```

The inode number, Unix only.

##### isDir \{#isdir-1\}

```ts
isDir: boolean;
```

Whether the file is a directory. This value is mutually exclusive to `isFile`.

##### isFile \{#isfile-1\}

```ts
isFile: boolean;
```

Whether the file is a regular file. This value is mutually exclusive to `isDir`.

##### isSymlink \{#issymlink-1\}

```ts
isSymlink: boolean;
```

Whether the file is a symbolic link.

##### lastAccessTime? \{#lastaccesstime\}

```ts
lastAccessTime?: number;
```

The `ftLastAccessTime` value of the file, Windows only.

The value is equivalent to a [FILETIME](https://learn.microsoft.com/en-us/windows/win32/api/minwinbase/ns-minwinbase-filetime) struct, which represents the number of 100-nanosecond intervals since January 1, 1601 (UTC).

##### lastWriteTime? \{#lastwritetime\}

```ts
lastWriteTime?: number;
```

The `ftLastWriteTime` value of the file, Windows only.

The value is equivalent to a [FILETIME](https://learn.microsoft.com/en-us/windows/win32/api/minwinbase/ns-minwinbase-filetime) struct, which represents the number of 100-nanosecond intervals since January 1, 1601 (UTC).

##### len \{#len\}

```ts
len: number;
```

The size of the file in bytes.

##### mode? \{#mode\}

```ts
mode?: number;
```

The rights applied to the file, Unix only.

##### modified? \{#modified\}

```ts
modified?: Date;
```

Last modification time of the file.

The value can be `undefined` if failed to get this information.

##### mtime? \{#mtime\}

```ts
mtime?: number;
```

Last modification time of the file, in seconds since Unix Epoch, Unix only.

##### mtimeNsec? \{#mtimensec\}

```ts
mtimeNsec?: number;
```

Last modification time of the file, in nanoseconds since `mtime`, Unix only.

##### nlink? \{#nlink\}

```ts
nlink?: number;
```

The number of hard links pointing to the file, Unix only.

##### rdev? \{#rdev\}

```ts
rdev?: number;
```

The device ID of the file (if it is a special one), Unix only.

##### readOnly \{#readonly\}

```ts
readOnly: boolean;
```

Whether the file is read-only (unwritable).

##### size? \{#size\}

```ts
size?: number;
```

The total size of the file in bytes, Unix only.

##### uid? \{#uid\}

```ts
uid?: number;
```

The user ID of the owner of the file, Unix only.

***

### MkdirOptions \{#mkdiroptions\}

```ts
type MkdirOptions = object;
```

Mkdir options.

#### Properties

##### mode? \{#mode-1\}

```ts
mode?: number;
```

Unix permission when creating the directory, by default is `0o777`.

:::note
This option only works on Unix platforms and is ignored on Windows platforms.
:::

###### Default Value

`0o777`

##### recursive? \{#recursive\}

```ts
recursive?: boolean;
```

Whether make directory recursively, by default is `false`.

###### Default Value

`false`

***

### OpenOptions \{#openoptions\}

```ts
type OpenOptions = object;
```

Open options.

:::tip
It is same with [std::fs::OpenOptions](https://doc.rust-lang.org/std/fs/struct.OpenOptions.html) in rust std library.
:::

#### See

[fs.open](#open)

#### Properties

##### append? \{#append\}

```ts
append?: boolean;
```

Set the file for append mode.

###### Default Value

`false`
,

##### create? \{#create\}

```ts
create?: boolean;
```

Create a new file or open it if it already exists.

In order for the file to be created, `write` or `append` access must be used.

###### Default Value

`false`
,

##### createNew? \{#createnew\}

```ts
createNew?: boolean;
```

Create a new file, failing if it already exists.

If this option is set, `create` and `truncate` options are ignored.

###### Default Value

`false`
,

##### read? \{#read-1\}

```ts
read?: boolean;
```

Set the file for read access.

###### Default Value

`false`
,

##### truncate? \{#truncate\}

```ts
truncate?: boolean;
```

Open the file and truncate the file to `0` length if it already exists.

###### Default Value

`false`
,

##### write? \{#write-1\}

```ts
write?: boolean;
```

Set the file for write access. If the file already exists, any "write" calls on it will 
overwrite the contents, without truncating it.

###### Default Value

`false`
,

***

### SymlinkOptions \{#symlinkoptions\}

```ts
type SymlinkOptions = "file" | "dir" | "junction";
```

#### See

[fs.symlink](#symlink)

## Functions

### link() \{#link\}

```ts
function link(oldpath, newpath): Promise<void>;
```

Create hard link from a file path.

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

`oldpath`

</td>
<td>

`string`

</td>
<td>

Original file path.

</td>
</tr>
<tr>
<td>

`newpath`

</td>
<td>

`string`

</td>
<td>

New symbolic link that pointing to the original file.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`void`\>

It resolves to nothing.

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if any parameter is invalid, or failed to create hard link from the file.

#### Example

```javascript
try {
  await fs.link("README.md", "linked-README.md");
  cmd.echo(`Created hard link "linked-README.md" pointing to "README.md"`);
} catch (e) {
  cmd.echo(`Failed to create hard link pointing to "README.md": ${e}`);
}
```

***

### linkSync() \{#linksync\}

```ts
function linkSync(oldpath, newpath): void;
```

Sync version of [link](#link).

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

`oldpath`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

`newpath`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Example

```javascript
try {
  fs.linkSync("README.md", "linked-README.md");
  cmd.echo(`Created hard link "linked-README.md" pointing to "README.md"`);
} catch (e) {
  cmd.echo(`Failed to create hard link pointing to "README.md": ${e}`);
}
```

***

### lstat() \{#lstat\}

```ts
function lstat(path): Promise<FileInfo>;
```

Get the status of a file by path.

:::note
This api doesn't follow symbolic link.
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

`path`

</td>
<td>

`string`

</td>
<td>

File path.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`FileInfo`](#fileinfo)\>

It resolves to the file status.

#### See

[fs.stat](#stat)

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if the file name is invalid, or failed to get file status.

#### Example

```javascript
const fstat = await fs.lstat("README.md");
```

***

### lstatSync() \{#lstatsync\}

```ts
function lstatSync(path): FileInfo;
```

Sync version of [lstat](#lstat).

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

`path`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

#### Returns

[`FileInfo`](#fileinfo)

#### Example

```javascript
const fstat = fs.lstatSync("README.md");
```

***

### mkdir() \{#mkdir\}

```ts
function mkdir(path, options?): Promise<void>;
```

Make a directory.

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

`path`

</td>
<td>

`string`

</td>
<td>

Directory path.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`MkdirOptions`](#mkdiroptions)

</td>
<td>

(Optional) Options when create directory, by default is `{recursive: false, mode: 0o777}`, the `mode` option only works on Unix platform, and is ignored on Windows platform.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`void`\>

It resolves to nothing.

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if any parameter is invalid, or failed to create hard mkdir from the file.

#### Example

```javascript
try {
  await fs.mkdir(".rsvim");
  cmd.echo(`Created directory ".rsvim"`);
} catch (e) {
  cmd.echo(`Failed to create directory ".rsvim": ${e}`);
}
```

***

### mkdirSync() \{#mkdirsync\}

```ts
function mkdirSync(path, options?): void;
```

Sync version of [mkdir](#mkdir).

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

`path`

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

[`MkdirOptions`](#mkdiroptions)

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Example

```javascript
try {
  fs.mkdirSync(".rsvim");
  cmd.echo(`Created directory ".rsvim"`);
} catch (e) {
  cmd.echo(`Failed to create directory ".rsvim": ${e}`);
}
```

***

### open() \{#open\}

```ts
function open(path, options?): Promise<File>;
```

Open a file and resolve to an instance of [fs.File](#file). The file does not need to previously exist if using the `create` or `createNew` open options.
The caller have to close the file to prevent resource leaking, see [fs.File.close](#close).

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

`path`

</td>
<td>

`string`

</td>
<td>

File path.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

[`OpenOptions`](#openoptions)

</td>
<td>

(Optional) Open options, by default is `{read: true}`. See [fs.OpenOptions](#openoptions).

</td>
</tr>
</tbody>
</table>

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`File`](#file)\>

It resolves to an instance of [fs.File](#file).

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if any parameters are invalid, or failed to open/create the file.

#### Example

```javascript
const file = await fs.open("README.md");
```

***

### openSync() \{#opensync\}

```ts
function openSync(path, options?): File;
```

Sync version of [open](#open).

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

`path`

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

[`OpenOptions`](#openoptions)

</td>
</tr>
</tbody>
</table>

#### Returns

[`File`](#file)

#### Example

```javascript
const file = fs.openSync("README.md");
```

***

### readDir() \{#readdir\}

```ts
function readDir(path): AsyncIterable<DirEntry>;
```

Read a directory with async iterator.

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

`path`

</td>
<td>

`string`

</td>
<td>

Directory path to read.

</td>
</tr>
</tbody>
</table>

#### Returns

`AsyncIterable`\<[`DirEntry`](#direntry)\>

Async iterator.

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if the path is invalid, or failed to read the directory.

#### Example

```javascript
for await (const entry of fs.readDir(".")) {
  cmd.echo(entry.name);
}
```

***

### readDirSync() \{#readdirsync\}

```ts
function readDirSync(path): Iterable<DirEntry>;
```

Sync version of [readDir](#readdir).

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

`path`

</td>
<td>

`string`

</td>
<td>

Directory path to read.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Iterable`](https://www.typescriptlang.org/docs/handbook/iterators-and-generators.html#iterable-interface)\<[`DirEntry`](#direntry)\>

Iterator.

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if the path is invalid, or failed to read the directory.

#### Example

```javascript
for (const entry of fs.readDirSync(".")) {
  cmd.echo(entry.name);
}
```

***

### readFile() \{#readfile\}

```ts
function readFile(path): Promise<Uint8Array<ArrayBufferLike>>;
```

Read a file in binary mode, i.e. into an array of bytes buffer, without open/close a file descriptor/handle.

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

`path`

</td>
<td>

`string`

</td>
<td>

File path to read.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)\<`ArrayBufferLike`\>\>

It resolves to [Uint8Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array) that contains all the file contents as bytes array.

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if the file name is invalid, or failed to read the file.

#### Example

```javascript
const buffer = await fs.readFile("README.md");
```

***

### readFileSync() \{#readfilesync\}

```ts
function readFileSync(path): Uint8Array;
```

Sync version of [readFile](#readfile).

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

`path`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

#### Returns

[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)

#### Example

```javascript
const buffer = fs.readFileSync("README.md");
```

***

### readTextFile() \{#readtextfile\}

```ts
function readTextFile(path): Promise<string>;
```

Read a file in text mode, i.e. into a string, without open/close a file descriptor/handle.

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

`path`

</td>
<td>

`string`

</td>
<td>

File path to read.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`string`\>

It resolves to text string that contains all the file contents.

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if the file name is invalid, or failed to read the file.

#### Example

```javascript
const payload = await fs.readTextFile("README.md");
```

***

### readTextFileSync() \{#readtextfilesync\}

```ts
function readTextFileSync(path): string;
```

Sync version of [readTextFile](#readtextfile).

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

`path`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

#### Returns

`string`

#### Example

```javascript
const payload = fs.readTextFileSync("README.md");
```

***

### stat() \{#stat\}

```ts
function stat(path): Promise<FileInfo>;
```

Get the status of a file by path.

:::note
This api follows symbolic link.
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

`path`

</td>
<td>

`string`

</td>
<td>

File path.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<[`FileInfo`](#fileinfo)\>

It resolves to the file status.

#### See

[fs.lstat](#lstat)

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if the file name is invalid, or failed to get file status.

#### Example

```javascript
const fstat = await fs.stat("README.md");
```

***

### statSync() \{#statsync\}

```ts
function statSync(path): FileInfo;
```

Sync version of [stat](#stat).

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

`path`

</td>
<td>

`string`

</td>
</tr>
</tbody>
</table>

#### Returns

[`FileInfo`](#fileinfo)

#### Example

```javascript
const fstat = fs.statSync("README.md");
```

***

### symlink() \{#symlink\}

```ts
function symlink(
   oldpath, 
   newpath, 
   options?
): Promise<void>;
```

Create symbolic link from a file path.

On Windows platforms, you should specify the 3rd parameter "options" with below 3 options:

- `"file"` or `"dir"`: Pointing to [CreateSymbolicLinkW](https://learn.microsoft.com/en-us/windows/win32/api/winbase/nf-winbase-createsymboliclinkw) function.
- `"junction"`: NTFS v5+ features roughly equivalent to Unix directory symbolic links.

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

`oldpath`

</td>
<td>

`string`

</td>
<td>

Original file path.

</td>
</tr>
<tr>
<td>

`newpath`

</td>
<td>

`string`

</td>
<td>

New symbolic link that pointing to the original file.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

`"file"` \| `"dir"` \| `"junction"`

</td>
<td>

(Optional) Only used on Windows platforms, will be ignored on Unix platforms. By default is `"junction"`.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`void`\>

It resolves to nothing.

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if any parameter is invalid, or failed to create symbolic link from the file.

#### Example

```javascript
try {
  // Linux
  await fs.symlink("README.md", "linked-README.md");
  // Windows
  await fs.symlink("README.md", "linked-README.md", "junction");
  cmd.echo(`Created symbolic link "linked-README.md" pointing to "README.md"`);
} catch (e) {
  cmd.echo(`Failed to create symbolic link pointing to "README.md": ${e}`);
}
```

***

### symlinkSync() \{#symlinksync\}

```ts
function symlinkSync(
   oldpath, 
   newpath, 
   options?
): void;
```

Sync version of [symlink](#symlink).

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

`oldpath`

</td>
<td>

`string`

</td>
</tr>
<tr>
<td>

`newpath`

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

`"file"` \| `"dir"` \| `"junction"`

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Example

```javascript
try {
  // Linux
  fs.symlinkSync("README.md", "linked-README.md");
  // Windows
  fs.symlinkSync("README.md", "linked-README.md", "junction");
  cmd.echo(`Created symbolic link "linked-README.md" pointing to "README.md"`);
} catch (e) {
  cmd.echo(`Failed to create symbolic link pointing to "README.md": ${e}`);
}
```
