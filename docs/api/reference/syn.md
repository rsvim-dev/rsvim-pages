---
title: syn API
sidebar_position: 9
---

The `Rsvim.syn` object for tree-sitter syntax highlighting.

## Example

```javascript
const syn = Rsvim.syn;

await syn.loadParser({ grammarPath: "./tree-sitter-c" });
```

## Type Aliases

### LoadParserOptions \{#loadparseroptions\}

```ts
type LoadParserOptions = object;
```

Options to load a tree-sitter parser.

#### See

[syn.loadParser](#loadparser)

#### Properties

##### grammarPath \{#grammarpath\}

```ts
grammarPath: string;
```

The tree-sitter parser path to load.

***

### ParserMetadata \{#parsermetadata\}

```ts
type ParserMetadata = object;
```

Tree-sitter parser metadata.

#### See

[syn.getParserMetadata](#getparsermetadata)

#### Properties

##### camelcase \{#camelcase\}

```ts
camelcase: string;
```

The tree-sitter parser name's camelcase.

##### fileTypes \{#filetypes\}

```ts
fileTypes: string[];
```

The tree-sitter parser file types.

##### highlightsPath? \{#highlightspath\}

```ts
highlightsPath?: string;
```

The tree-sitter parser highlights query path.

##### highlightsQuery? \{#highlightsquery\}

```ts
highlightsQuery?: string;
```

The tree-sitter parser highlights query.

##### injectionRegex? \{#injectionregex\}

```ts
injectionRegex?: string;
```

The tree-sitter parser injection regex.

##### injectionsPath? \{#injectionspath\}

```ts
injectionsPath?: string;
```

The tree-sitter parser injections query path.

##### injectionsQuery? \{#injectionsquery\}

```ts
injectionsQuery?: string;
```

The tree-sitter parser injections query.

##### name \{#name\}

```ts
name: string;
```

The tree-sitter parser name.

##### path \{#path\}

```ts
path: string;
```

The tree-sitter parser path.

##### scope \{#scope\}

```ts
scope: string;
```

The tree-sitter parser scope.

##### tagsPath? \{#tagspath\}

```ts
tagsPath?: string;
```

The tree-sitter parser tags query path.

##### tagsQuery? \{#tagsquery\}

```ts
tagsQuery?: string;
```

The tree-sitter parser tags query.

## Functions

### getParserMetadata() \{#getparsermetadata\}

```ts
function getParserMetadata(name): ParserMetadata | undefined;
```

Get tree-sitter parser metadata by parser name.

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

The parser's name.

</td>
</tr>
</tbody>
</table>

#### Returns

[`ParserMetadata`](#parsermetadata) \| `undefined`

It returns all the loaded parser names.

#### Example

```javascript
// Get parser metadata by name.
const parserMetadata = syn.getParserMetadata("rust");
cmd.echo(`Rust parser metadata: ${parserMetadata}`);
```

***

### listParsers() \{#listparsers\}

```ts
function listParsers(): string[];
```

List all loaded tree-sitter parsers.

#### Returns

`string`[]

It returns all the loaded parser names.

#### Example

```javascript
// Print all loaded parser names.
const allParserNames = syn.listParsers();
cmd.echo(`All loaded parsers: ${allParserNames}`);
```

***

### loadParser() \{#loadparser\}

```ts
function loadParser(options): Promise<string[]>;
```

Load tree-sitter parsers.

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

`options`

</td>
<td>

[`LoadParserOptions`](#loadparseroptions)

</td>
<td>

Load options.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`string`[]\>

It returns all the loaded parser names.

#### See

[tree-sitter - List of parsers](https://github.com/tree-sitter/tree-sitter/wiki/List-of-parsers)

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if `options` is an invalid option, or failed to load.

#### Example

```javascript
// Load `tree-sitter-c` parser.
const parserNames = await syn.loadParser({grammarPath: "./tree-sitter-c"});
cmd.echo(`Loaded parsers: ${parserNames}`);
```

***

### loadParserSync() \{#loadparsersync\}

```ts
function loadParserSync(options): string[];
```

Load tree-sitter parsers synchronizely.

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

`options`

</td>
<td>

[`LoadParserOptions`](#loadparseroptions)

</td>
<td>

Load options.

</td>
</tr>
</tbody>
</table>

#### Returns

`string`[]

It returns all the loaded parser names.

#### See

[loadParser](#loadparser)

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if `options` is an invalid option, or failed to load.

#### Example

```javascript
// Load `tree-sitter-c` parser synchronizely.
const parserNames = syn.loadParserSync({grammarPath: "./tree-sitter-c"});
cmd.echo(`Loaded parsers: ${parserNames}`);
```
