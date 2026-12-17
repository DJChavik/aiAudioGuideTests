# Только новые тесты

npx playwright test tests/discover.spec.ts --project=chromium

# Все тесты

npx playwright test

# Конкретный тест

npx playwright test --grep "category chip"

////////////////////////////////

# Перейти в локальную копию репозитория Чавека

cd /c/Develop/GeoGuide/frontend/Ai-geo-guide/tests

# Убедиться, что репозиторий синхронизирован

git pull origin main

# Скопировать папки сюда (если они лежат уровнем выше)

cp -r ../Maestro .
cp -r ../playwright-report .

# Добавить, закоммитить, запушить

git add Maestro playwright-report
git commit -m "Add Maestro and playwright-report"
git push origin main

/////////////////////////////
cd /c/Develop/GeoGuide/frontend/Ai-geo-guide/tests

# синхронизация

git pull origin main

# если playwright.config.ts лежит уровнем выше или в другом месте — скопировать в корень

cp ../playwright.config.ts .

# скопировать папки Maestro и playwright-report (если ещё не внутри)

cp -r ../Maestro .
cp -r ../playwright-report .

# добавить всё

git add playwright.config.ts Maestro playwright-report
git commit -m "Add playwright.config.ts, Maestro and playwright-report"
git push origin main
