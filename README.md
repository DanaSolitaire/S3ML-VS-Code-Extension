# S4 / S3ML VS Code Extension

Syntax highlighting, editor configuration, and optional color themes for **Simplified Semantic System Markup Language** (S4) files.

The extension recognizes both `.s4` and `.s3ml` extensions. They share the same TextMate grammar and language configuration.

## Features

- **Syntax highlighting** for S4 constructs:
  - Objects: `<...>`
  - Descriptions: `~...~`
  - Block comments: `#...#`
  - Properties: `-name:`
  - Morphs: `{...}`
  - Indices: `[...]`
  - Single-quoted values and double-quoted strings
- **Bracket matching**, auto-closing pairs, and surround-with-pairs for S4 delimiters
- **File icons** in the explorer for `.s4` and `.s3ml` files
- **Color themes** tuned for `source.s4` (dark and light)

## Installation

### From the Marketplace

Search for **s4 Syntax Highlighter** (publisher: TradezoneDevelopmentInc) in the Extensions view, or install from [Open VSX / Visual Studio Marketplace](https://marketplace.visualstudio.com/) when published.

### From source

1. Clone this repository.
2. Open the folder in VS Code.
3. Press `F5` to launch an **Extension Development Host** with the extension loaded.

To package a `.vsix`:

```bash
npm install -g @vscode/vsce
vsce package
```

## Usage

1. Open or create a file with extension `.s4` or `.s3ml`.
2. VS Code assigns the matching language mode automatically.
3. Optional: choose a theme under **File → Preferences → Theme → Color Theme**:
   - **S4 Dark Theme** / **S4 Light Theme**

Themes only adjust colors for S4 scopes; the rest of the UI follows your base theme (`vs-dark` or `vs`).

## Development

| Task | Command |
|------|---------|
| Run extension | **Run Extension** launch config (`F5`) |
| Integration tests | `npm test` or **Extension Tests** launch config |

This extension is **grammar-only** (no activation code). Contributions live in `package.json`, `syntaxes/`, `language-configuration.json`, and `themes/`.

## Project layout

```
syntaxes/s4.tmLanguage.json   # TextMate grammar (s4 + s3ml)
language-configuration.json   # Brackets, auto-close, folding
themes/                       # Color themes and file icons
```

## License

MIT — see [LICENSE](LICENSE). Copyright (c) 2023 Tradezone Development, Inc.

## Links

- Repository: [github.com/DanaSolitaire/S3ML-VS-Code-Extension](https://github.com/DanaSolitaire/S3ML-VS-Code-Extension)