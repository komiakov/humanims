# HUMANIMS

Next.js, PostgreSQL и Prisma ORM.

## Запуск в Docker

Из корня проекта с запущенным Docker и Docker Compose:

```bash
docker compose up -d --wait db
docker compose build web
docker compose run --rm web npm exec -- prisma migrate deploy
docker compose up -d web
```

Приложение доступно на [localhost:3000/overview](http://localhost:3000/overview). Подключение к PostgreSQL можно проверить через [localhost:3000/api/health](http://localhost:3000/api/health). При успешном запросе к базе он возвращает `{"status":"ok"}`.

Для остановки используй `docker compose down`. Данные сохраняются в томе `postgres_data`.

## Локальные настройки

На новом клоне создай `.env` из `.env.example`. Эта команда генерирует случайный пароль для локальной базы и записывает файл с доступом только для владельца:

```bash
node -e 'const fs = require("node:fs"); const password = require("node:crypto").randomBytes(32).toString("hex"); fs.writeFileSync(".env", fs.readFileSync(".env.example", "utf8").replaceAll("replace_with_a_random_hex_password", password), { flag: "wx", mode: 0o600 });'
```

`.env` игнорируется Git и исключён из Docker build context. При запуске на хосте `DATABASE_URL` использует адрес `127.0.0.1:5432`. Внутри Compose адрес базы — `db:5432`, и Compose формирует URL из `POSTGRES_USER`, `POSTGRES_PASSWORD` и `POSTGRES_DB`.

## Миграции Prisma

Первая миграция уже есть в `prisma/migrations`. Команда `prisma migrate deploy` из раздела запуска применяет её к пустой базе. Проверить состояние миграций можно так:

```bash
docker compose run --rm web npm exec -- prisma migrate status
```

Для создания следующей миграции измени `prisma/schema.prisma` и запусти CLI на хосте, пока контейнер PostgreSQL работает:

```bash
npm ci
npx prisma migrate dev --name describe_change
npx prisma generate
```

Новые файлы в `prisma/migrations` добавляй в Git. Чтобы Docker-версия приложения подхватила новый клиент Prisma, выполни `docker compose up -d --build web`.

Для разработки интерфейса с горячей перезагрузкой можно оставить PostgreSQL в Docker и запускать Next.js на хосте через `npm run dev`, остановив контейнер `web`, чтобы освободить порт 3000.
