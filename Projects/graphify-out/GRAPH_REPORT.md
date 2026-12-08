# Graph Report - Projects  (2026-12-07)

## Corpus Check
- 55 files · ~16,914 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 1, .drawio 1)

## Summary
- 328 nodes · 520 edges · 25 communities (18 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `56e3d017`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- devDependencies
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
- CategoriesPage.tsx
- package.json
- ActiveButton.tsx
- MainTableContainer.tsx
- FilterSlotContainer.tsx
- vite.config.ts
- zustand
- typescript@~6.0.2

## God Nodes (most connected - your core abstractions)
1. `CategoriesPage()` - 30 edges
2. `react` - 26 edges
3. `compilerOptions` - 21 edges
4. `compilerOptions` - 15 edges
5. `request()` - 14 edges
6. `antd` - 12 edges
7. `SideBar` - 10 edges
8. `Navbar()` - 10 edges
9. `react-router-dom` - 9 edges
10. `App()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `fetchProductCard()` --calls--> `request()`  [EXTRACTED]
  src/components/productManagement/cardFeatures/ProductCards.tsx → src/Utils/request.ts
- `ProductCards()` --calls--> `request()`  [EXTRACTED]
  src/components/productManagement/cardFeatures/ProductCards.tsx → src/Utils/request.ts
- `App()` --calls--> `ProductShowPage()`  [EXTRACTED]
  src/App.tsx → src/pages/management/ShowCards/ProductShowPage.tsx
- `MainLayoutPage()` --calls--> `SideBar`  [EXTRACTED]
  src/mainLayoutPage/MainLayoutPage.tsx → src/components/sidebar/SideBar.tsx
- `App()` --calls--> `CategoriesPage()`  [EXTRACTED]
  src/App.tsx → src/pages/management/productManagement/categories/CategoriesPage.tsx

## Import Cycles
- None detected.

## Communities (25 total, 7 thin omitted)

### Community 0 - "devDependencies"
Cohesion: 0.17
Nodes (15): devDependencies, eslint@^10.10.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.6, globals@^17.12.0, tailwindcss@^4.3.5, typescript-eslint@^8.69.0 (+7 more)

### Community 1 - "MainLayoutPage.tsx"
Cohesion: 0.13
Nodes (16): react, react-router-dom, App(), MainLayoutPage(), BookShow(), ProductItems, CardComponent(), CardComponentProps (+8 more)

### Community 2 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, @ant-design/cssinjs@^2.2.0, antd@^6.6.5, axios@^1.20.0, @base-ui/react@^1.8.0, class-variance-authority@^0.7.1, cn@^0.4.0, @fontsource-variable/geist@^5.3.0 (+14 more)

### Community 3 - "SideBar.tsx"
Cohesion: 0.09
Nodes (24): react-icons@^5.7.0, antd, react-icons, AntMenuItem, isMenuItem(), MenuComponent(), MenuComponentProps, MenuLevel (+16 more)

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
Cohesion: 0.15
Nodes (12): lucide-react@^1.47.0, lucide-react, App(), bottomAffiliateLinks, mainNavSections, defineProps, ProductCardProps, ProductCards() (+4 more)

### Community 9 - "compilerOptions"
Cohesion: 0.29
Nodes (6): compilerOptions, baseUrl, ignoreDeprecations, paths, files, references

### Community 10 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 11 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + TypeScript + Vite

### Community 14 - "CategoriesPage.tsx"
Cohesion: 0.06
Nodes (38): FormActions(), FormActionsProps, FormSubmitVariant, SUBMIT_VARIANTS, ICON_VARIANTS, ModalBox(), ModalBoxProps, ModalIconVariant (+30 more)

### Community 15 - "package.json"
Cohesion: 0.15
Nodes (12): @types/node@^24.13.6, @types/react@^19.3.0, @types/react-dom@^19.2.7, @types/react-router-dom@^5.3.3, name, private, type, version (+4 more)

### Community 16 - "ActiveButton.tsx"
Cohesion: 0.25
Nodes (8): ActiveButton(), ActiveButtonProps, STYLE_VARIANTS, STYLE_VARIANTS, SummuryCards(), SummuryCardsProps, ActiveButtonStyleType, SummuryCards

### Community 17 - "MainTableContainer.tsx"
Cohesion: 0.24
Nodes (7): @ant-design/icons@^6.3.4, @ant-design/icons, ActionButton(), ActionButtonProps, MainTableContainer(), MainTableContainerProps, PrimaryActionConfig

### Community 18 - "FilterSlotContainer.tsx"
Cohesion: 0.33
Nodes (6): FilterOption, FilterSlot(), FilterSlotProps, FilterSlotContainer(), FilterSlotContainerProps, FilterSlotItem

### Community 19 - "vite.config.ts"
Cohesion: 0.25
Nodes (6): @tailwindcss/vite@^4.3.5, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, @tailwindcss/vite, vite, @vitejs/plugin-react

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `MainLayoutPage.tsx` to `dependencies`, `SideBar.tsx`, `HeaderComponent.tsx`, `Footer.tsx`, `CategoriesPage.tsx`, `package.json`, `ActiveButton.tsx`, `MainTableContainer.tsx`, `FilterSlotContainer.tsx`?**
  _High betweenness centrality (0.212) - this node is a cross-community bridge._
- **Should `MainLayoutPage.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1330049261083744 - nodes in this community are weakly interconnected._
- **Why does `antd` connect `SideBar.tsx` to `MainLayoutPage.tsx`, `dependencies`, `CategoriesPage.tsx`, `package.json`, `MainTableContainer.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `CategoriesPage()` connect `CategoriesPage.tsx` to `ActiveButton.tsx`, `MainLayoutPage.tsx`, `FilterSlotContainer.tsx`, `MainTableContainer.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `SideBar.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0873440285204991 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._