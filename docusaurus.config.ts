import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const config: Config = {
  title: "RSVIM",
  tagline: "The VIM editor reinvented in Rust+JavaScript.",
  favicon:
    "https://raw.githubusercontent.com/rsvim-dev/assets/main/logo/RSVIM-logo.png",

  future: {
    v4: true,
    faster: true,
  },

  // Set the production url of your site here
  url: "https://rsvim.pages.dev/",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "rsvim-dev", // Usually your GitHub org/user name.
  projectName: "rsvim", // Usually your repo name.

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          exclude: [
            // Docusaurus defaults.
            "**/_*.{js,jsx,ts,tsx,md,mdx}",
            "**/_*/**",
            "**/*.test.{js,jsx,ts,tsx}",
            "**/__tests__/**",
            // TypeDoc's index of all modules, it duplicates "api/introduction".
            "api/reference/index.md",
          ],
          async sidebarItemsGenerator({
            defaultSidebarItemsGenerator,
            ...args
          }) {
            type Items = Awaited<
              ReturnType<typeof defaultSidebarItemsGenerator>
            >;
            // TypeDoc puts namespace pages in a "namespaces" folder, e.g. the
            // `TextEncoder` namespace in Web API. Inline them into the parent.
            const inline = (items: Items): Items =>
              items.flatMap((item) => {
                if (item.type !== "category") return [item];
                if (item.label === "namespaces") return inline(item.items);
                return [{ ...item, items: inline(item.items) }];
              });
            const items = inline(await defaultSidebarItemsGenerator(args));

            // TypeDoc generates one page per module, put the `Rsvim.*`
            // modules (`buf.md`, `cmd.md`, ...) under the "Rsvim API" page
            // (`01__rsvim.md`). Web API is a category, it stays as it is.
            const rsvim = args.docs.find(
              (doc) => doc.id === "api/reference/rsvim",
            );
            if (args.item.dirName !== "api/reference" || !rsvim) return items;
            return [
              {
                type: "category",
                label: rsvim.title,
                link: { type: "doc", id: rsvim.id },
                items: items.filter(
                  (item) => item.type === "doc" && item.id !== rsvim.id,
                ),
              },
              ...items.filter((item) => item.type !== "doc"),
            ];
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // Generated API docs are not in this repo, skip their edit links.
          editUrl: ({ versionDocsDirPath, docPath }) =>
            docPath.startsWith("api/reference/")
              ? undefined
              : `https://github.com/rsvim-dev/rsvim-pages/tree/main/${versionDocsDirPath}/${docPath}`,
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      // Generate API docs from vendor/rsvim/src/*.ts (copied by `just sync`)
      // on every `start`/`build`. The output directory is git-ignored and
      // cleaned on each run.
      "docusaurus-plugin-typedoc",
      {
        // "typedoc" options
        name: "Rsvim",
        entryPoints: ["./vendor/rsvim/src/*.ts"],
        tsconfig: "./vendor/rsvim/tsconfig.json",
        out: "./docs/api/reference",
        readme: "none",
        disableSources: true,
        sort: ["kind", "static-first", "alphabetical", "visibility"],
        // The sources are type checked in the rsvim repository, and their
        // dependencies (e.g. es-toolkit) are not installed here.
        skipErrorChecking: true,
        plugin: ["typedoc-plugin-mdn-links"],
        // "typedoc-plugin-markdown" options
        // One page per module, e.g. `Rsvim.buf` is `buf.md`.
        router: "module",
        hidePageTitle: true,
        indexFormat: "htmlTable",
        parametersFormat: "htmlTable",
        interfacePropertiesFormat: "htmlTable",
        classPropertiesFormat: "htmlTable",
        enumMembersFormat: "htmlTable",
        typeDeclarationFormat: "htmlTable",
        propertyMembersFormat: "htmlTable",
        useCodeBlocks: true,
        expandObjects: false,
        expandParameters: false,
        // Write TypeDoc's anchors as `{#id}` heading ids, otherwise Docusaurus
        // generates different ids when names collide on a page, e.g. type
        // `CommandOptions` and getter `Command.options` in `process`.
        useCustomAnchors: true,
        customAnchorsFormat: "escapedCurlyBrace",
        // "typedoc-docusaurus-theme" options
        // Use the Docusaurus autogenerated sidebar, it reads the frontmatter
        // (title, sidebar_position) written in the source comments.
        sidebar: { autoConfiguration: false },
      },
    ],
  ],

  themes: [
    "@docusaurus/theme-mermaid",
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      /** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
      {
        // Your options:

        // `hashed` is recommended as long-term-cache of index file is possible.
        hashed: true,

        // For Docs using Chinese, it is recomended to set:
        // language: ["en", "zh"],
        language: ["en"],

        // Customize the keyboard shortcut to focus search bar (default is "mod+k"):
        // searchBarShortcutKeymap: "s", // Use 'S' key
        // searchBarShortcutKeymap: "ctrl+shift+f", // Use Ctrl+Shift+F

        // If you're using `noIndex: true`, set `forceIgnoreNoIndex` to enable local index:
        // forceIgnoreNoIndex: true,
      },
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image:
      "https://raw.githubusercontent.com/rsvim-dev/assets/main/logo/RSVIM-logo.png",
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 6,
    },
    docs: {
      sidebar: {
        hideable: true,
      },
    },
    navbar: {
      title: "RSVIM",
      logo: {
        src: "https://raw.githubusercontent.com/rsvim-dev/assets/main/logo/RSVIM-logo.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "userManualSidebarId",
          position: "left",
          label: "Docs",
        },
        {
          type: "docSidebar",
          sidebarId: "apiReferencesSidebarId",
          position: "left",
          label: "API",
        },
        {
          label: "Blog",
          to: "/blog",
          position: "left",
        },
        {
          type: "docsVersionDropdown",
          position: "right",
        },
        {
          type: "localeDropdown",
          position: "right",
        },
        {
          href: "https://github.com/rsvim-dev/rsvim",
          // label: "GitHub",
          className: "header-github-link",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Resource",
          items: [
            {
              label: "RFC",
              href: "https://github.com/rsvim-dev/rfc",
            },
          ],
        },
        {
          title: "Community",
          items: [
            {
              label: "Discord",
              href: "https://discord.gg/5KtRUCAByB",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} RSVIM. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: [
        "powershell",
        "bash",
        "python",
        "rust",
        "javascript",
        "typescript",
        "json",
        "yaml",
      ],
    },
  } satisfies Preset.ThemeConfig,
  markdown: {
    format: "mdx",
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: "warn",
      onBrokenMarkdownImages: "warn",
    },
  },
};

export default config;
