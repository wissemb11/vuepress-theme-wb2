# `vuepress-theme-wb2`

![npm version](https://img.shields.io/npm/v/vuepress-theme-wb2)
![GitHub license](https://img.shields.io/github/license/wissemb11/vuepress-theme-wb2)

`vuepress-theme-wb2` is a custom VuePress 2 theme designed to seamlessly integrate the **WBC component library** into your documentation site. It provides dynamic layouts, multi-language support, and RTL/LTR switching, all configurable via your VuePress `config.js` file.

This theme is the core technical component of the `wb-vuepress2` scaffolding tool, providing a powerful and brand-aligned foundation for your documentation.

## ✨ Core Features

* **WBC Component Integration:** Replaces standard VuePress UI elements (Navbar, Sidebar, etc.) with custom components from your `WBC` library.
* **Dynamic Layouts:** All layout elements are configured via `config.js` or page-specific frontmatter, allowing for fine-grained control without touching the theme's code.
* **Multi-Language & RTL Support:** Built-in functionality for `locales` and `rtl` settings.
* **Extensible:** Built on the popular `vuepress-theme-reco`, inheriting its features and structure.

## 📦 Installation

To use this theme in your VuePress 2 project, you need to install it along with `vuepress-theme-reco`.

```bash
# Using npm
npm install vuepress-theme-wb2 vuepress-theme-reco

# Using yarn
yarn add vuepress-theme-wb2 vuepress-theme-reco
```

## ⚙️ Configuration

`vuepress-theme-wb2` extends the functionality of `vuepress-theme-reco` and is configured through your project's `.vuepress/config.js` file.

### Basic `config.js`

In your `config.js`, set the theme to `wb2`.

```javascript
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  theme: 'wb2',
  // ... other configs
})
```

### Theme Options

Your theme's behavior is controlled by the `themeConfig` object. This is where you configure the WBC components and other layout options. The following is a basic example of how to configure the navbar.

```javascript
// .vuepress/config.js
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  theme: 'wb2',
  themeConfig: {
    navbar: {
      logo: '/images/logo.png',
      links: [
        { text: 'Guide', link: '/guide/' },
        { text: 'Config', link: '/config/' },
        {
          text: 'GitHub',
          link: '[https://github.com/your-org/vuepress-theme-wb2](https://github.com/your-org/vuepress-theme-wb2)'
        }
      ]
    },
    // The theme also inherits all configurations from vuepress-theme-reco
    // For example, you can still configure the sidebar as you would with reco.
    sidebar: 'auto',
    // ... other reco-specific configs
  }
})
```

### Using Markdown Frontmatter

You can override theme configurations on a per-page basis using Markdown frontmatter. This is useful for customizing a single page's layout without affecting the entire site.

```markdown
---
home: true
navbar: false
# The above will hide the navbar for this specific page.
---
# Welcome to my page
This page has a custom layout.
```

### Multi-language & RTL Support

To enable multi-language support, use VuePress's `locales` option in your `config.js`. The theme will automatically adapt to the language settings.

For Right-to-Left (RTL) languages, the theme supports switching the layout direction.

## 🚀 Get Started

The easiest way to start a new project with this theme is to use the `wb-vuepress2` scaffolding tool. It sets up a new VuePress project with `vuepress-theme-wb2` pre-configured for you.

```bash
npx create-wb-vuepress2 my-docs-site
```

> **For detailed documentation and a full configuration guide, please visit the official `wb-press2` documentation site at [https://theme2.wbc-ui.com](https://theme2.wbc-ui.com).**

## 🤝 Contributing

We welcome contributions! Please feel free to open issues or submit pull requests on our [GitHub repository](https://github.com/wissemb11/vuepress-theme-wb2).

## 📄 License

This project is licensed under the MIT License.
