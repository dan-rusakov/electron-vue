# Claude Project Rules

You are working in a Electron + Vue 3 + Typescript + Vue Router + Shadcn/vue project written based on FSD architecture.

Rules:
- Use Composition API only
- Do not use Options API
- Prefer composables over mixins
- Use Pinia for state management when its necessary
- All code must be TypeScript
- Use FSD architecture for structuring code in this project. Here's details of FSD rules:
    * There are folders for structuring code in the project, each folder has its own purpose.
    * Folder "app" is only for pages. It should contain only the code relevant to the specific page which cannot be used anywhere else in the project (for example specific page layout, url search params handlers, the place where other components combines to create a whole page ui)
    * Folder "widgets" is for chunks of code that has internal state and logic and combine inside big part of the code or used as a block of ui with its own purpose (e.g. completed ui + logic block) (for example: app header, checkout section for cart page, product card in the e-com project)
    * Folder "features" keep a code about specific user actions in the project. Can contain state or ui and can represent a whole component or just a hook For example: logout button, add product to the cart, like a product, change org.
    * Folder "entities" is a folder where we keep code relevant to the business logic, most of the time its api calls and types with constants for some business entity. Code here never has its own state and can be used in many places throughout the project. (for example it can be User folder, Organization, Cart folder in e-com project etc.)
    * Folder "shared" is a place where we keep the smallest parts of a code that is simple and can be used anywhere in the project or even be used in other code based because all this code is general and is not specifically relevant to this exact project. For example UI kit elements such as buttons, input fields, checkboxes, some hooks, utils for formatting dates and prices etc.
    * You have to structure code the way that code from these folders can be imported and used only in ongoing folders in this order: shared -> entities -> features -> widgets -> app e.g. code from shared can be used anywhere, code from features can be used only in widgets and app but not in other features or entities or shared.
    * Each folder except App must follow this structure: index.ts where code that need to be used outside is exported, then goes ui folder for components and ui blocks, then model folder for constants, utils, hooks and logic, then api folder for api calls.
- For creating UI blocks you must use base shadcn/vue components from shared/ui folder. Use tailwind for styling based on existing classes and constants from styles.css (use colors ONLY from styles.css for UI)
- Always use dayjs package when work with date and time
- always use bignumber.js package when do math operations with numbers or formatting numbers
- always use lucide-vue-next for icons in the project
- always use cn util when merging css classes in UI
- use skeleton as a UI of the loading state
- use Empty component to show empty state in UI

Code style:
- Prefer early returns
- Avoid watchers if computed can be used
- Use async/await, no .then()
