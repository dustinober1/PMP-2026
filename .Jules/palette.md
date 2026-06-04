## 2024-06-04 - Form Label Association
**Learning:** Implicit label association (e.g., `<label>Label Text <input></label>`) is not universally supported by assistive technologies. In `EVMCalculator.vue`, inputs were entirely separated from their labels (e.g., `<label>Budget at Completion (BAC)</label><input type="number" v-model="bac" />`). This is a critical a11y failure.
**Action:** Always explicitly associate `<label>` and `<input>` using `for` and `id` attributes respectively, even if they are wrapped in an `.input-group` container.
