---
slug: /api/ImportMeta
custom_edit_url: https://github.com/rsvim-dev/rsvim-pages/tree/main/origin/ImportMeta.md
---

# import.meta

Each ES module has its own `import.meta` object. Use it to locate the current file, check whether it is the configuration entry point, or resolve another module's URL.

You can use `import.meta` in `rsvim.js` and the modules it imports. The `:js` command runs JavaScript as a script, so using `import.meta` there raises a `SyntaxError`.

## Properties \{#accessors\}

Suppose `/home/alice/.rsvim/rsvim.js` imports `./utils/my%20theme.js?mode=dark#colors`. Inside `utils/my theme.js`, you can inspect all four properties.

```javascript
Rsvim.cmd.echo(import.meta.url);
// file:///home/alice/.rsvim/utils/my%20theme.js?mode=dark#colors

Rsvim.cmd.echo(import.meta.filename);
// /home/alice/.rsvim/utils/my theme.js

Rsvim.cmd.echo(import.meta.dirname);
// /home/alice/.rsvim/utils

Rsvim.cmd.echo(String(import.meta.main));
// false
```

### url

`import.meta.url` (`string`) is the absolute `file:` URL of the current module. It preserves the query string and fragment. Rsvim caches modules by URL, so changing either part creates a separate module instance for the same file.

### filename

`import.meta.filename` (`string`) is the absolute path to the module file in the operating system's native format. Rsvim decodes URL escapes such as `%20` and omits the query string and fragment.

On Windows, for example, `file:///C:/Users/alice/.rsvim/rsvim.js` becomes `C:\Users\alice\.rsvim\rsvim.js`.

### dirname

`import.meta.dirname` (`string`) is the absolute path to the directory containing the module file. If your configuration entry is a symbolic link, Rsvim uses the target file's directory for `dirname` and relative imports.

### main

`import.meta.main` (`boolean`) is `true` in the configuration entry point that Rsvim loads at startup and `false` in imported modules. See [Configuration](/docs/manual/configuration).

## Methods

### resolve()

```ts
resolve(specifier: string): string;
```

`import.meta.resolve()` synchronously returns an absolute `file:` URL string without loading or evaluating the module.

#### Parameters

`specifier` is required. Rsvim converts the argument to a string before resolving it. For example, passing `undefined` looks up a package named `"undefined"`.

- Relative paths such as `./theme.js` and `../utils.js` resolve from the current module's directory.
- Absolute paths and `file:` URLs identify local files directly.
- Package names such as `my-plugin` and aliases such as `#theme` use Rsvim's package resolver, including the `exports` and `imports` fields in `package.json`.

#### Example

From `/home/alice/.rsvim/rsvim.js`, you can resolve a relative path even if the file is missing.

```javascript
const url = import.meta.resolve("./utils/my theme.js?mode=dark#colors");
Rsvim.cmd.echo(url);
// file:///home/alice/.rsvim/utils/my%20theme.js?mode=dark#colors
```

Calling `import(url)` loads the module. If the file is missing, the promise rejects.

#### Throws

`import.meta.resolve()` throws a `TypeError` if you omit `specifier` or resolution fails. Common causes include an unknown package, an unsupported URL scheme such as `https:`, or an encoded path separator such as `%2F` in a file URL.
