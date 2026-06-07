## 2024-06-07 - Avoid Re-instantiating Intl objects on every format
**Learning:** Re-instantiating `Intl` formatter objects on every function call is very expensive.
**Action:** Extract `Intl` instantiation into constants, so the object can be reused.
