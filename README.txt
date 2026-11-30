Band Together — draft migration batch 1
Apply only to a fresh project after review. SQL has not been executed against PostgreSQL.
Foundation and seed are transactional, one-time migrations. All application tables deny client access by default. No RPCs or storage access policies yet. Demo stays DRAFT. Quest text is preserved verbatim, including General Training tasks, pending review. Subjective essay max_marks remains NULL.
PRIVATE_player_import.sql contains personal learning data: keep outside Git and execute only after both verified Auth users exist. Replace UUID placeholders; never commit this file. All 65 quests were Pending for both players. No test history imported.
Before deploying: review existing GAS business logic, implement read policies and protected RPCs, immutability, expiry/concurrency enforcement, audio policies, and test two-account isolation.
