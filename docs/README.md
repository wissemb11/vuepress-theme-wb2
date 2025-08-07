# `vuepress-theme-wb2`

[![npm version](https://img.shields.io/npm/v/vuepress-theme-wb2)](https://www.npmjs.com/package/vuepress-theme-wb2)
[![GitHub license](https://img.shields.io/github/license/wissemb11/vuepress-theme-wb2)](https://github.com/wissemb11/vuepress-theme-wb2)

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

## 🚀 Get Started

The easiest way to start a new project with this theme is to use the **`wb-press2` scaffolding tool**, which is the full product this theme is a part of.

```bash
npx create-wb-press2 my-docs-site
```

> **For detailed documentation and a full configuration guide, please visit the official `wb-press2` documentation site at [https://theme2.wbc-ui.com](https://theme2.wbc-ui.com).**

## 🤝 Contributing

We welcome contributions! Please feel free to open issues or submit pull requests on our [GitHub repository](https://github.com/wissemb11/vuepress-theme-wb2).

## 📄 License

This project is licensed under the MIT License.
"""

# --- Updated theme2.wbc-ui.com.md ---
doc_site_md_content = """# `vuepress-theme-wb2` Documentation

### A custom VuePress 2 theme featuring WBC components for a seamless documentation experience.

This project is a powerful and highly configurable VuePress 2 theme designed to integrate a custom component library (WBC) into your documentation. It provides a modern, consistent, and brand-aligned look and feel, with dynamic layouts and robust support for internationalization. This theme is the core technical component of the `wb-press2` scaffolding tool, providing a powerful foundation for building beautiful documentation sites.

---

## ✨ Core Features

* **WBC Component Integration:** This theme replaces standard VuePress UI elements such as the `Navbar` and `Sidebar` with components from your custom **WBC component library**. This ensures a unified visual identity across your project.
* **Dynamic Layouts:** All layout elements are highly configurable via your `config.js` file or on a per-page basis using Markdown frontmatter. This gives you complete control over the structure without needing to modify the theme's core code.
* **Multi-Language & RTL Support:** The theme provides built-in, ready-to-use functionality for multi-language sites using VuePress's `locales` option, including support for Right-to-Left (RTL) languages.
* **Extensible & Robust:** Built on the popular `vuepress-theme-reco`, this theme inherits a wide range of features and a stable foundation, making it both powerful and reliable.

## 📦 Installation

To use this theme in your VuePress 2 project, you must install it along with `vuepress-theme-reco`, which serves as its base. You can find the package on npm at [https://www.npmjs.com/package/vuepress-theme-wb2](https://www.npmjs.com/package/vuepress-theme-wb2).

```bash
# Using npm
npm install vuepress-theme-wb2 vuepress-theme-reco

# Using yarn
yarn add vuepress-theme-wb2 vuepress-theme-reco
```

## ⚙️ Configuration

`vuepress-theme-wb2` is configured through your project's `.vuepress/config.js` file. The theme extends `vuepress-theme-reco`, so you have access to all of its configuration options in addition to the custom ones provided by `wb2`.

### Basic `config.js`

To activate the theme, simply set it as an alias in your `config.js`.

```javascript
import { defineUserConfig } from 'vuepress'

export default defineUserConfig({
  theme: 'wb2',
  // ... other configs
})
```

### Theme-Specific Options

The custom behavior of the theme is controlled via the `themeConfig` object. This is where you configure the WBC components and other unique layout options.

## 🚀 Get Started

The easiest way to start a new project with this theme is to use the `wb-press2` scaffolding tool. It sets up a new VuePress project with `vuepress-theme-wb2` pre-configured for you.

```bash
npx create-wb-press2 my-docs-site
```

## 👨‍💻 About the Developer

This theme was developed and is maintained by **Wissem Boughamoura**.
* **Website:** [https://www.wi-bg.com](https://www.wi-bg.com)
* **Email:** wissemb11@gmail.com

## 🔗 Resources & Links

* **GitHub Repository:** [https://github.com/wissemb11/vuepress-theme-wb2](https://github.com/wissemb11/vuepress-theme-wb2)
* **npm Package:** [https://www.npmjs.com/package/vuepress-theme-wb2](https://www.npmjs.com/package/vuepress-theme-wb2)
* **Official Documentation:** You are currently viewing this documentation site, which is a live example of the theme in action!
"""

# --- Updated LinkedIn Teaser Article.md ---
linkedin_teaser_content = """# Extended LinkedIn Teaser Article

**Headline:** Building on giants: How I'm leveraging VuePress and open-source to create better documentation.

**Body:**

Hello, connections! I'm excited to share a project I've been working on that I believe will resonate with many of you who build and maintain documentation for your projects.

I've always believed that great software deserves great documentation, but getting a consistent, beautiful, and feature-rich documentation site up and running can often be a chore. That's why I created **`vuepress-theme-wb2`**, a new custom theme for VuePress 2.

This theme is designed to be the backbone of a modern documentation experience. It's built with the developer in mind, focusing on:

* **Seamless Component Integration:** It's built to directly integrate with my WBC component library, ensuring a unified visual identity and user experience. No more clashing styles between your app and your docs.
* **Dynamic & Flexible Layouts:** Configure the entire look and feel of your site from a single `config.js` file. Need to hide a navbar on a specific page? A simple frontmatter configuration handles it.
* **Ready for a Global Audience:** The theme has built-in support for multiple languages and Right-to-Left (RTL) layouts, so your documentation can truly be worldwide from day one.
* **Built on a Solid Foundation:** By extending the popular `vuepress-theme-reco`, it inherits a robust and battle-tested feature set, giving you both stability and advanced functionality.

This project wouldn't be possible without the incredible work of the open-source community. A huge thank you to the creators and maintainers of **Vue.js**, **VuePress**, and **`vuepress-theme-reco`**. As the author, Wissem Boughamoura, I invite you to learn more about my work on my personal website at `https://www.wi-bg.com`.

This theme is the foundation for an even larger project, **`wb-press2`**, a complete framework that will allow you to scaffold a full documentation site with just one command.

If this sounds interesting, I invite you to take a look at the project on GitHub and npm. Your feedback and support are invaluable as I prepare for the full launch.

🔗 **Explore the theme on GitHub:** [https://github.com/wissemb11/vuepress-theme-wb2](https://github.com/wissemb11/vuepress-theme-wb2)
📦 **Find the package on npm:** [https://www.npmjs.com/package/vuepress-theme-wb2](https://www.npmjs.com/package/vuepress-theme-wb2)
📚 **Read the official documentation:** [https://theme2.wbc-ui.com](https://theme2.wbc-ui.com)

Stay tuned for more updates on the full `wb-press2` launch!

#VuePress #WebDevelopment #OpenSource #JavaScript #Documentation #WBC #FrontEnd #DeveloperLife #npm