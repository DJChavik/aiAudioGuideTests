# Только новые тесты
npx playwright test tests/discover.spec.ts --project=chromium

# Все тесты
npx playwright test

# Конкретный тест
npx playwright test --grep "category chip"