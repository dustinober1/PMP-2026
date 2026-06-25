## 2024-06-25 - EVM Calculator Input Accessibility
**Learning:** In the `EVMCalculator.vue` component, `<label>` tags lacked `for` attributes connecting them to the respective `id`s of `<input>` elements. This is a common accessibility issue for screen readers.
**Action:** When inspecting forms or input groups in VitePress themes, verify that all inputs have unique IDs matched by their corresponding label `for` attributes.
