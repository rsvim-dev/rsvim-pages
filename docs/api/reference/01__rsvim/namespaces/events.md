---
title: events
---

Use `Rsvim.events` to create an [EventEmitter](#eventemitter) for your plugin.

## Example

```javascript
const events = Rsvim.events;
const emitter = new events.EventEmitter();
```

## Classes

### EventEmitter \{#eventemitter\}

The constructor takes no arguments. Each instance starts with its own
empty set of listeners.

:::note
You can create and extend emitters. Methods for registering listeners and
emitting events are not yet available.
:::

#### Example

Define a TypeScript subclass with two events. `match` takes a line number
and the matching text. `done` takes no arguments.

```typescript
type SearchEvents = {
  match: [line: number, text: string];
  done: [];
};

class Search extends Rsvim.events.EventEmitter<SearchEvents> {}
const search = new Search();
```

#### Type Parameters

<table>
<thead>
<tr>
<th>Type Parameter</th>
<th>Default type</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td>

<a id="type-parameter-t"></a> `T` *extends* `EventMap`\<`T`\>

</td>
<td>

`DefaultEventMap`

</td>
<td>

An optional map from event names to tuples of argument types.
Use `[]` for an event that takes no arguments. Omit `T` to create an emitter
without declaring event types.

</td>
</tr>
</tbody>
</table>

#### Constructors

##### Constructor

```ts
new EventEmitter<T>(): EventEmitter<T>;
```

###### Returns

[`EventEmitter`](#eventemitter)\<`T`\>
