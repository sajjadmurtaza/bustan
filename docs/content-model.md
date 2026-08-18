# Content model

Activities are the product’s source of truth. IDs are stable strings such as `nature-grow-bean`. Completions persist those IDs, so seeds must never regenerate identifiers at runtime.

Each activity stores:

- age range, duration, location, difficulty
- materials and structural safety (`safetyLevel`, `supervisionRequired`, warnings)
- parent involvement and preparation
- child-facing instructions and reflection prompts
- optional Islamic connection with `contentReviewStatus`

Islamic connections may include Qur’an (surah, ayah, Arabic, translation, source) or hadith (collection, reference, text). Child Mode never receives draft, rejected, or incomplete sources.
