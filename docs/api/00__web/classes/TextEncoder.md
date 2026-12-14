Encode string text into bytes, it only supports "utf-8" encoding.

## See

[TextEncoder](https://developer.mozilla.org/docs/Web/API/TextEncoder)

## Constructors

### Constructor

```ts
new TextEncoder(): TextEncoder;
```

#### Returns

`TextEncoder`

#### Example

```javascript
const encoder = new TextEncoder();
```

## Accessors

### encoding

#### Get Signature

```ts
get encoding(): string;
```

The encoding used by encoder, this always returns "utf-8".

##### Returns

`string`

## Methods

### encode()

```ts
encode(input?): Uint8Array;
```

Encode string text to [Uint8Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array).

#### Parameters

<table>
<thead>
<tr>
<th>Parameter</th>
<th>Type</th>
<th>Default value</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`input`

</td>
<td>

`unknown`

</td>
<td>

`""`

</td>
<td>

Value to encode as text. Defaults to an empty string when omitted or `undefined`.

</td>
</tr>
</tbody>
</table>

#### Returns

[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)

Encoded uint8 bytes array.

#### Example

```javascript
const encodedBytes = new TextEncoder().encode("Hello, World!");
```

#### Throws

[TypeError](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypeError) if the input cannot be converted to a string.

***

### encodeInto()

```ts
encodeInto(src, dest): object;
```

Encode string text into [Uint8Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array).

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

`src`

</td>
<td>

`string`

</td>
<td>

Text that need encode.

</td>
</tr>
<tr>
<td>

`dest`

</td>
<td>

[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)

</td>
<td>

Destination that receives the encoded uint8 bytes array.

</td>
</tr>
</tbody>
</table>

#### Returns

`object`

Encode result, it contains two numbers: the "read" Unicode code units from src string, and the "written" UTF-8 bytes into the dest buffer.

<table>
<thead>
<tr>
<th>Name</th>
<th>Type</th>
</tr>
</thead>
<tbody>
<tr>
<td>

`read`

</td>
<td>

`number`

</td>
</tr>
<tr>
<td>

`written`

</td>
<td>

`number`

</td>
</tr>
</tbody>
</table>

#### Throws

[TypeError](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypeError) with code `ERR_INVALID_ARG_TYPE` if src is not a string or dest is not a [Uint8Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array).
