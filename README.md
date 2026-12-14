# Search Full App Names

A GNOME Shell extension that shows full application names in the overview search results. Long names wrap onto two lines instead of being cut off with "…".

Without it, apps with long, similar names are hard to tell apart when you search with the Super key: for example, five results that all read "LibreOffice…".

## Installation

From [extensions.gnome.org](https://extensions.gnome.org) (once the extension is approved), or manually:

```bash
git clone https://github.com/michalw387/gnome-search-full-app-names.git
cd gnome-search-full-app-names
gnome-extensions pack --force
gnome-extensions install --force search-full-app-names@michalw387.github.io.shell-extension.zip
```

Then log out and back in (on Wayland) and enable the extension:

```bash
gnome-extensions enable search-full-app-names@michalw387.github.io
```

## How it works

GNOME creates the app icons in search results with `expandTitleOnHover: false`, so their labels stay ellipsized. The extension wraps `AppSearchProvider.createResultObject()` and switches the label to word wrapping. The stylesheet reserves room for two lines, because the search grid sizes each result for a single line of text. Disabling the extension restores the labels.

## Compatibility

GNOME Shell 50

## License

GPL-2.0-or-later
