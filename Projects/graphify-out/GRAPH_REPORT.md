# Graph Report - Projects  (2026-11-30)

## Corpus Check
- 35 files · ~8,376 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 222 nodes · 317 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- package.json
- MainLayoutPage.tsx
- dependencies
- SideBar.tsx
- compilerOptions
- components.json
- compilerOptions
- HeaderComponent.tsx
- Footer.tsx
- compilerOptions
- scripts
- React + TypeScript + Vite

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 21 edges
2. `compilerOptions` - 15 edges
3. `react` - 13 edges
4. `antd` - 11 edges
5. `Navbar()` - 10 edges
6. `react-router-dom` - 9 edges
7. `BookShow()` - 7 edges
8. `SideBar` - 6 edges
9. `App()` - 6 edges
10. `MainLayoutPage()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `MainLayoutPage()` --calls--> `SideBar`  [EXTRACTED]
  src/mainLayoutPage/MainLayoutPage.tsx → src/components/sidebar/SideBar.tsx
- `MainLayoutPage()` --calls--> `Navbar()`  [EXTRACTED]
  src/mainLayoutPage/MainLayoutPage.tsx → src/components/header/HeaderComponent.tsx
- `App()` --calls--> `MainLayoutPage()`  [EXTRACTED]
  src/App.tsx → src/mainLayoutPage/MainLayoutPage.tsx
- `App()` --calls--> `BookShow()`  [EXTRACTED]
  src/App.tsx → src/pages/bookShow/BookShow.tsx
- `App()` --calls--> `HomePage()`  [EXTRACTED]
  src/App.tsx → src/pages/homePage/HomePage.tsx

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.08
Nodes (33): @tailwindcss/vite@^4.3.3, devDependencies, eslint@^10.10.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.6, globals@^17.12.0, @types/node@^24.13.6 (+25 more)

### Community 1 - "MainLayoutPage.tsx"
Cohesion: 0.14
Nodes (17): react, react-router-dom, App(), MainLayoutPage(), BookShow(), ProductItems, CardComponent(), CardComponentProps (+9 more)

### Community 2 - "dependencies"
Cohesion: 0.07
Nodes (26): dependencies, @ant-design/icons@^6.3.4, antd@^6.6.5, axios@^1.20.0, @base-ui/react@^1.8.0, class-variance-authority@^0.7.1, cn@^0.4.0, @fontsource-variable/geist@^5.3.0 (+18 more)

### Community 3 - "SideBar.tsx"
Cohesion: 0.10
Nodes (12): react-icons@^5.7.0, antd, react-icons, MenuComponent(), MenuComponentProps, MenuComponent(), MenuComponentProps, SideBar (+4 more)

### Community 4 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, baseUrl, erasableSyntaxOnly, ignoreDeprecations, jsx, lib (+15 more)

### Community 5 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 6 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 7 - "HeaderComponent.tsx"
Cohesion: 0.21
Nodes (11): AmazonNavbarProps, CartIcon(), departments, languageOptions, LocationPinIcon(), MenuFoldOutlined(), MenuUnfoldOutlined(), Navbar() (+3 more)

### Community 8 - "Footer.tsx"
Cohesion: 0.25
Nodes (5): lucide-react@^1.47.0, lucide-react, App(), bottomAffiliateLinks, mainNavSections

### Community 9 - "compilerOptions"
Cohesion: 0.29
Nodes (6): compilerOptions, baseUrl, ignoreDeprecations, paths, files, references

### Community 10 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 11 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + TypeScript + Vite

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `MainLayoutPage.tsx` to `package.json`, `dependencies`, `SideBar.tsx`, `HeaderComponent.tsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.08408408408408409 - nodes in this community are weakly interconnected._
- **Why does `antd` connect `SideBar.tsx` to `package.json`, `MainLayoutPage.tsx`, `dependencies`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `MainLayoutPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.135632183908046 - nodes in this community are weakly interconnected._
- **Why does `react-router-dom` connect `MainLayoutPage.tsx` to `package.json`, `dependencies`, `SideBar.tsx`, `HeaderComponent.tsx`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.07407407407407407 - nodes in this community are weakly interconnected._
- **Should `SideBar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09666666666666666 - nodes in this community are weakly interconnected._