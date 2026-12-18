---
title: Web API
sidebar_position: 3
---

The [globalThis](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/globalThis) global object, compatible with [WinterTC](https://min-common-api.proposal.wintertc.org/) web platform APIs.

## See

[MDN - Web APIs](https://developer.mozilla.org/docs/Web/API).

## Namespaces

<table>
<thead>
<tr>
<th>Namespace</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

[TextDecoder](namespaces/TextDecoder.md)

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

[TextEncoder](namespaces/TextEncoder.md)

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

## Classes

### TextDecoder \{#textdecoder\}

Decode bytes array into string text.

#### See

[TextDecoder](https://developer.mozilla.org/docs/Web/API/TextDecoder)

#### Constructors

##### Constructor

```ts
new TextDecoder(encoding?, options?): TextDecoder;
```

Create a TextDecoder instance with specified encoding.

Per the [WHATWG Encoding Standard](https://encoding.spec.whatwg.org/), the encodings supported by the TextDecoder API are outlined in the tables below. For each encoding, one or more aliases may be used.

| Encoding | Aliases |
|----------|---------|
|'ibm866'  | '866', 'cp866', 'csibm866' |
|'iso-8859-2' | 'csisolatin2', 'iso-ir-101', 'iso8859-2', 'iso88592', 'iso_8859-2', 'iso_8859-2:1987', 'l2', 'latin2' |
|'iso-8859-3' | 'csisolatin3', 'iso-ir-109', 'iso8859-3', 'iso88593', 'iso_8859-3', 'iso_8859-3:1988', 'l3', 'latin3' |
| 'iso-8859-4' | 'csisolatin4', 'iso-ir-110', 'iso8859-4', 'iso88594', 'iso_8859-4', 'iso_8859-4:1988', 'l4', 'latin4' |
| 'iso-8859-5' | 'csisolatincyrillic', 'cyrillic', 'iso-ir-144', 'iso8859-5', 'iso88595', 'iso_8859-5', 'iso_8859-5:1988' |
| 'iso-8859-6' | 'arabic', 'asmo-708', 'csiso88596e', 'csiso88596i', 'csisolatinarabic', 'ecma-114', 'iso-8859-6-e', 'iso-8859-6-i', 'iso-ir-127', 'iso8859-6', 'iso88596', 'iso_8859-6', 'iso_8859-6:1987' |
| 'iso-8859-7' | 'csisolatingreek', 'ecma-118', 'elot_928', 'greek', 'greek8', 'iso-ir-126', 'iso8859-7', 'iso88597', 'iso_8859-7', 'iso_8859-7:1987', 'sun_eu_greek' |
| 'iso-8859-8' | 'csiso88598e', 'csisolatinhebrew', 'hebrew', 'iso-8859-8-e', 'iso-ir-138', 'iso8859-8', 'iso88598', 'iso_8859-8', 'iso_8859-8:1988', 'visual' |
| 'iso-8859-8-i' | 'csiso88598i', 'logical' |
| 'iso-8859-10' | 'csisolatin6', 'iso-ir-157', 'iso8859-10', 'iso885910', 'l6', 'latin6' |
| 'iso-8859-13' | 'iso8859-13', 'iso885913' |
| 'iso-8859-14' | 'iso8859-14', 'iso885914' |
| 'iso-8859-15' | 'csisolatin9', 'iso8859-15', 'iso885915', 'iso_8859-15', 'l9' |
| 'koi8-r' | 'cskoi8r', 'koi', 'koi8', 'koi8_r' |
| 'koi8-u' | 'koi8-ru' |
| 'macintosh' | 'csmacintosh', 'mac', 'x-mac-roman' |
| 'windows-874' | 'dos-874', 'iso-8859-11', 'iso8859-11', 'iso885911', 'tis-620' |
| 'windows-1250' | 'cp1250', 'x-cp1250' |
| 'windows-1251' | 'cp1251', 'x-cp1251' |
| 'windows-1252' | 'ansi_x3.4-1968', 'ascii', 'cp1252', 'cp819', 'csisolatin1', 'ibm819', 'iso-8859-1', 'iso-ir-100', 'iso8859-1', 'iso88591', 'iso_8859-1', 'iso_8859-1:1987', 'l1', 'latin1', 'us-ascii', 'x-cp1252' |
| 'windows-1253' | 'cp1253', 'x-cp1253' |
| 'windows-1254' | 'cp1254', 'csisolatin5', 'iso-8859-9', 'iso-ir-148', 'iso8859-9', 'iso88599', 'iso_8859-9', 'iso_8859-9:1989', 'l5', 'latin5', 'x-cp1254' |
| 'windows-1255' | 'cp1255', 'x-cp1255' |
| 'windows-1256' | 'cp1256', 'x-cp1256' |
| 'windows-1257' | 'cp1257', 'x-cp1257' |
| 'windows-1258' | 'cp1258', 'x-cp1258' |
| 'x-mac-cyrillic' | 'x-mac-ukrainian' |
| 'gbk' | 'chinese', 'csgb2312', 'csiso58gb231280', 'gb2312', 'gb_2312', 'gb_2312-80', 'iso-ir-58', 'x-gbk'
| 'gb18030' | |
| 'big5' | 'big5-hkscs', 'cn-big5', 'csbig5', 'x-x-big5' |
| 'euc-jp' | 'cseucpkdfmtjapanese', 'x-euc-jp' |
| 'iso-2022-jp' | 'csiso2022jp' |
| 'shift_jis' | 'csshiftjis', 'ms932', 'ms_kanji', 'shift-jis', 'sjis', 'windows-31j', 'x-sjis' |
| 'euc-kr' | 'cseuckr', 'csksc56011987', 'iso-ir-149', 'korean', 'ks_c_5601-1987', 'ks_c_5601-1989', 'ksc5601', 'ksc_5601', 'windows-949' |

###### Parameters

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

`encoding?`

</td>
<td>

`unknown`

</td>
<td>

`"utf-8"`

</td>
<td>

Encoding label, converted to a string. Defaults to "utf-8" when omitted or `undefined`.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

\{ `fatal?`: `boolean`; `ignoreBOM?`: `boolean`; \}

</td>
<td>

`undefined`

</td>
<td>

Decode options. The `fatal` and `ignoreBOM` flags are converted to booleans and default to `false`.

</td>
</tr>
<tr>
<td>

`options.fatal?`

</td>
<td>

`boolean`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
</tr>
<tr>
<td>

`options.ignoreBOM?`

</td>
<td>

`boolean`

</td>
<td>

`undefined`

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns

[`TextDecoder`](#textdecoder)

###### Example

```javascript
const cmd = Rsvim.cmd;

const bytes = new Uint8Array([
  0xf0, 0x9d, 0x93, 0xbd,
  0xf0, 0x9d, 0x93, 0xae,
  0xf0, 0x9d, 0x94, 0x81,
  0xf0, 0x9d, 0x93, 0xbd
]);
if (new TextDecoder().decode(bytes) !== "𝓽𝓮𝔁𝓽") {
  cmd.echo("Failed to decode");
}
```

###### See

 - [Node.js - WHATWG supported encodings](https://nodejs.org/api/util.html#whatwg-supported-encodings)
 - [encoding_rs - Relationship with Windows Code Pages](https://docs.rs/encoding_rs/latest/encoding_rs/#relationship-with-windows-code-pages)
 - [encoding_rs - Supported Encodings](https://docs.rs/encoding_rs/latest/encoding_rs/#statics)

###### Throws

[TypeError](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypeError) if the encoding cannot be converted to a string, or with code `ERR_INVALID_ARG_TYPE` if options is not an object.

###### Throws

[RangeError](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/RangeError) with code `ERR_ENCODING_NOT_SUPPORTED` for an unsupported encoding label.

#### Accessors

##### encoding \{#encoding\}

###### Get Signature

```ts
get encoding(): string;
```

The canonical name of the encoding used by decoder, e.g. `"utf-8"` or
`"gbk"`.

###### Returns

`string`

##### fatal \{#fatal\}

###### Get Signature

```ts
get fatal(): boolean;
```

Whether throw [TypeError](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypeError) when decoding error because the data is malformed.

###### Returns

`boolean`

##### ignoreBOM \{#ignorebom\}

###### Get Signature

```ts
get ignoreBOM(): boolean;
```

Whether ignore unicode "Byte-Order-Mark" (BOM) when decoding the data.

###### Returns

`boolean`

#### Methods

##### decode() \{#decode\}

```ts
decode(input?, options?): string;
```

Decode a bytes array to string text. The bytes array can be an [ArrayBuffer](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer), [SharedArrayBuffer](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer), [TypedArray](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypedArray) or [DataView](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/DataView).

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

`input?`

</td>
<td>

 \| [`ArrayBuffer`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer) \| [`SharedArrayBuffer`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer) \| [`TypedArray`](#typedarray) \| [`DataView`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/DataView)\<`ArrayBufferLike`\>

</td>
<td>

(Optional) Bytes array, by default is `new Uint8Array()`.

</td>
</tr>
<tr>
<td>

`options?`

</td>
<td>

\{ `stream?`: `boolean`; \}

</td>
<td>

Decode options. The `stream` flag is converted to a boolean and defaults to `false`. Set it to `true` when more bytes are expected.

</td>
</tr>
<tr>
<td>

`options.stream?`

</td>
<td>

`boolean`

</td>
<td>

&hyphen;

</td>
</tr>
</tbody>
</table>

###### Returns

`string`

Decoded string text.

###### Example

```javascript
// Single pass, non-stream
const str1 = new TextDecoder().decode(new Uint8Array([1,2,3,4]));

// Stream
const decoder = new TextDecoder();
let str2 = "";
str2 += decoder.decode(new Uint8Array([1]), {stream: true});
str2 += decoder.decode(new Uint8Array([2,3]), {stream: true});
str2 += decoder.decode(new Uint8Array([4]), {stream: true});
str2 += decoder.decode(undefined, {stream: false}); // Flush buffer and finish decoding.
```

###### See

[TextDecoder](https://developer.mozilla.org/docs/Web/API/TextDecoder)

###### Throws

[TypeError](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypeError) with code `ERR_INVALID_ARG_TYPE` if input is not an [ArrayBuffer](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer), [SharedArrayBuffer](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer), [TypedArray](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypedArray) or [DataView](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/DataView), or options is not an object.

###### Throws

[TypeError](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypeError) with code `ERR_ENCODING_INVALID_ENCODED_DATA` if the data is malformed and `fatal` is set.

***

### TextEncoder \{#textencoder\}

Encode string text into bytes, it only supports "utf-8" encoding.

#### See

[TextEncoder](https://developer.mozilla.org/docs/Web/API/TextEncoder)

#### Constructors

##### Constructor

```ts
new TextEncoder(): TextEncoder;
```

###### Returns

[`TextEncoder`](#textencoder)

###### Example

```javascript
const encoder = new TextEncoder();
```

#### Accessors

##### encoding \{#encoding-1\}

###### Get Signature

```ts
get encoding(): string;
```

The encoding used by encoder, this always returns "utf-8".

###### Returns

`string`

#### Methods

##### encode() \{#encode\}

```ts
encode(input?): Uint8Array;
```

Encode string text to [Uint8Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array).

###### Parameters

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

`input?`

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

###### Returns

[`Uint8Array`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)

Encoded uint8 bytes array.

###### Example

```javascript
const encodedBytes = new TextEncoder().encode("Hello, World!");
```

###### Throws

[TypeError](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypeError) if the input cannot be converted to a string.

##### encodeInto() \{#encodeinto\}

```ts
encodeInto(src, dest): object;
```

Encode string text into [Uint8Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array).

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

###### Returns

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

###### Throws

[TypeError](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypeError) with code `ERR_INVALID_ARG_TYPE` if src is not a string or dest is not a [Uint8Array](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array).

## Type Aliases

### TypedArray \{#typedarray\}

```ts
type TypedArray = 
  | Int8Array
  | Uint8Array
  | Uint8ClampedArray
  | Int16Array
  | Uint16Array
  | Int32Array
  | Uint32Array
  | Float32Array
  | Float64Array
  | BigInt64Array
  | BigUint64Array;
```

[TypedArray](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/TypedArray)

## Functions

### clearInterval() \{#clearinterval\}

```ts
function clearInterval(id): void;
```

Cancel a repeated timer previously established by calling [setInterval](#setinterval).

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

`id`

</td>
<td>

`number`

</td>
<td>

The ID (integer) which identifies the schedule.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if ID is not an integer.

***

### clearTimeout() \{#cleartimeout\}

```ts
function clearTimeout(id): void;
```

Cancel a timeout previously established by calling [setTimeout](#settimeout).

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

`id`

</td>
<td>

`number`

</td>
<td>

The ID (integer) which identifies the timer.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if ID is not an integer.

***

### queueMicrotask() \{#queuemicrotask\}

```ts
function queueMicrotask(callback): void;
```

A microtask is a short function which is executed after the function or module which created it exits and
only if the JavaScript execution stack is empty, but before returning control to the event loop being used
to drive the script's execution environment.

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

`callback`

</td>
<td>

() => `void`

</td>
<td>

A function to be executed.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if callback is not a function.

***

### reportError() \{#reporterror\}

```ts
function reportError(error): void;
```

Dispatch an uncaught exception. Similar to synchronous version of `setTimeout(() => {throw error;}, 0);`.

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

`error`

</td>
<td>

`any`

</td>
<td>

Anything to be thrown.

</td>
</tr>
</tbody>
</table>

#### Returns

`void`

***

### setInterval() \{#setinterval\}

```ts
function setInterval(
   callback, 
   delay?, 
   ...args
): number;
```

Set a repeated timer that calls a function, with a fixed time delay between each call.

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

`callback`

</td>
<td>

(...`args`) => `void`

</td>
<td>

A function to be executed every `delay` milliseconds.

</td>
</tr>
<tr>
<td>

`delay?`

</td>
<td>

`number`

</td>
<td>

(Optional) The milliseconds that the timer should delay in between execution of the function, by default is `1`. It is truncated to an integer and bounded to the range of `[1, 2147483647]`.

</td>
</tr>
<tr>
<td>

...`args?`

</td>
<td>

`any`[]

</td>
<td>

(Optional) Additional arguments which are passed through to the function.

</td>
</tr>
</tbody>
</table>

#### Returns

`number`

The ID (integer) which identifies the timer created.

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if callback is not a function, or delay is neither a number or undefined.

***

### setTimeout() \{#settimeout\}

```ts
function setTimeout(
   callback, 
   delay?, 
   ...args
): number;
```

Set a timer which executes a function or specified piece of code once the timer expires.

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

`callback`

</td>
<td>

(...`args`) => `void`

</td>
<td>

A function to be executed after the timer expires.

</td>
</tr>
<tr>
<td>

`delay?`

</td>
<td>

`number`

</td>
<td>

(Optional) The milliseconds that the timer should wait before the function is executed, by default is `1`. It is truncated to an integer and bounded to the range of `[1, 2147483647]`.

</td>
</tr>
<tr>
<td>

...`args?`

</td>
<td>

`any`[]

</td>
<td>

(Optional) Additional arguments which are passed through to the function.

</td>
</tr>
</tbody>
</table>

#### Returns

`number`

The ID (integer) which identifies the timer created.

#### Throws

Throws [Error](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Error) if callback is not a function, or delay is neither a number or undefined.
