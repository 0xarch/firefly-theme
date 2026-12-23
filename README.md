# Firefly

Firefly is an EJS theme for [Ngwg](https://github.com/Ngwgers/Ngwg-core). It provides banners, post cards, configurable sidebars, archives, tags, categories, 404 pages, dynamic layouts, search UI, PJAX, long-post segments, i18n, and giscus integration.

## Enable

```yaml
theme: firefly
themes:
  firefly: https://github.com/0xarch/firefly-theme.git
language: en_US
plugins:
  seo: https://github.com/Ngwgers/Ngwg-ext-seo.git
  search: {}
```

The theme declares SEO and search as optional plugins. A URL-less declaration enables the theme source; omit the key to leave the feature disabled. Optional plugins are not installed automatically.

Theme options are configured with mapping form:

```yaml
theme:
  firefly:
    themeColor:
      hue: 210
      defaultMode: dark
    sidebar:
      position: left
```

Firefly expects site-owned images under `source/assets/images/`. Its package dependencies are installed by Bun when missing. Translations are `zh_CN` and `en_US`.

## License

[GPL-3.0](LICENSE)
