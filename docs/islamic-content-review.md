# Islamic content review

Allowed statuses: `draft`, `under_review`, `approved`, `rejected`.

Child Mode may render only `approved` items. Qur’an objects need surah, ayah, Arabic, translation, and translation source. Hadith objects need collection, reference, text, and authentication information.

Never generate fatwas, rulings, or unsourced quotations.

```bash
npm run validate:islamic-content
```

## Review ownership

Pre-QA editorial pass: local seed author (`reviewedBy: editorial-seed`) on 2026-08-18.

This is a structural and wording review of the seeded catalog. It is not a fatwa and does not claim a scholar sign-off.

## Visual treatment

- Qur’an text appears only as sourced parent-facing quotations, never as decoration or animation.
- No pseudo-Arabic lettering is used in the world or characters.
- Modest clothing is encoded in the shared character palettes (Noor, Lina, Hana, Amina wear hijab).
- There is no Ramadan/Eid seasonal world in this MVP (`ramadanWorld` remains false).

## Manual item review

| Activity                | Status    | Source                                | Child-visible | Notes                                  |
| ----------------------- | --------- | ------------------------------------- | ------------- | -------------------------------------- |
| think-count-spoons      | approved  | Character theme only                  | Yes           | Responsibility / putting things back   |
| think-shadow-shapes     | approved  | Qur’an 16:18, Saheeh International    | Yes           | Wonder at creation, not a ruling       |
| think-sort-laundry      | approved  | Character theme only                  | Yes           | Helping at home                        |
| build-cardboard-bridge  | approved  | Character theme only                  | Yes           | Patience                               |
| build-cup-phone         | approved  | Character theme only                  | Yes           | Kind speech                            |
| build-tape-book         | approved  | Qur’an 1:2, Saheeh International      | Yes           | Care / gratitude                       |
| build-organize-drawer   | approved  | Sahih Muslim 223                      | Yes           | Cleanliness hadith, sourced            |
| nature-grow-bean        | approved  | Qur’an 16:18, Saheeh International    | Yes           | Gratitude for living things            |
| nature-cloud-watch      | approved  | Qur’an 1:2, Saheeh International      | Yes           | Gratitude                              |
| nature-leaf-detective   | approved  | Character theme only                  | Yes           | Reflection on creation                 |
| nature-insect-sit       | approved  | Character theme only                  | Yes           | Mercy to creatures                     |
| nature-shadow-sundial   | **draft** | Qur’an 2:152 present but not released | **No**        | Hidden from Child Mode until approved  |
| move-family-walk        | approved  | Qur’an 16:18, Saheeh International    | Yes           | Gratitude                              |
| create-thankful-drawing | approved  | Qur’an 1:2, Saheeh International      | Yes           | Gratitude                              |
| create-tiny-book        | approved  | Character theme only                  | Yes           | Kindness                               |
| create-helper-machine   | approved  | Character theme only                  | Yes           | Helping                                |
| create-window-story     | approved  | Character theme only                  | Yes           | Attention / noticing                   |
| deen-gratitude-dua      | approved  | Qur’an 1:2, Saheeh International      | Yes           | Alhamdulillah practice                 |
| deen-set-table          | approved  | Character theme only                  | Yes           | Service                                |
| deen-clean-space        | approved  | Sahih Muslim 223                      | Yes           | Cleanliness                            |
| deen-kindness-jar       | approved  | Sahih al-Bukhari 13                   | Yes           | Wanting good for others                |
| deen-salah-practice     | approved  | Qur’an 31:17, Saheeh International    | Yes           | Gentle salah practice, no forcing      |
| deen-share-snack        | approved  | Character theme only                  | Yes           | Sharing as sadaqah, no invented ruling |

Approved items without a Qur’an/hadith object are character-theme explanations only. That is allowed.

## Safety vs instructions (practical catalog)

Reviewed against tools, choking, allergies, heat, water, outdoor risk, scissors, climbing, and cooking:

- Coins, glass jars, and snacks carry explicit warnings.
- Food activities require allergy checks and adult cutting.
- Outdoor nature activities forbid looking at the sun and throwing rocks.
- Salah practice is short, optional, and parent-modeled.
- High/hands-on items stay out of recommendations when a parent is unavailable.
