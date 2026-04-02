## 2024-04-02 - [Insecure PRNG via Math.random]
**Vulnerability:** Found `Math.random()` being used to generate random seeds and shuffle arrays in `ExamSimulator.vue` and `QuizComponent.vue`.
**Learning:** `Math.random()` is not cryptographically secure and can be vulnerable to prediction attacks. This can be problematic in exam/quiz contexts where predictable randomness might compromise integrity.
**Prevention:** Always use `crypto.getRandomValues()` to generate secure random numbers or perform shuffling where security or true unpredictability is required.
