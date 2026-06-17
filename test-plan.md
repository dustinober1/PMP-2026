1. **Identify Issue**: The options in `QuizComponent.vue` are `<div>` elements with `@click` handlers but no keyboard support, `tabindex`, or ARIA attributes. This makes the quiz inaccessible to keyboard users.
2. **Apply Changes**: Update `QuizComponent.vue` to add `tabindex="0"`, `role="button"`, `:aria-pressed`, and `@keydown.enter.prevent` / `@keydown.space.prevent` to the `.quiz-option` elements. Also add `:focus-visible` styles to give clear visual feedback when navigating via keyboard.
3. **Verify Changes**: Run build to ensure the app compiles properly. Write a `.Jules/palette.md` journal entry with the learning.
4. **Pre-commit and PR**: Run `pre_commit_instructions` tool, then use the `submit` tool.
