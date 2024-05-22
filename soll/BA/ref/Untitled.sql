CREATE TABLE "comics" (
  "id" integer PRIMARY KEY,
  "title" varchar,
  "author" varchar,
  "category_id" integer,
  "description" text,
  "img_url" text,
  "pdf_url" text,
  "published_date" date
);

CREATE TABLE "users" (
  "id" integer PRIMARY KEY,
  "username" varchar,
  "password" text,
  "role" varchar,
  "gender" varchar,
  "date_of_birth" date
);

CREATE TABLE "favorite" (
  "id" integer PRIMARY KEY,
  "user_id" integer,
  "comics_id" integer
);

CREATE TABLE "categories" (
  "id" integer PRIMARY KEY,
  "name" varchar
);

CREATE TABLE "qr_code" (
  "id" integer PRIMARY KEY,
  "qr_pfad" text,
  "comics_id" integer
);

CREATE TABLE "quiz" (
  "id" integer PRIMARY KEY,
  "quation" text,
  "answer1" text,
  "answer2" text,
  "answer3" text,
  "answer4" text
);

CREATE TABLE "score" (
  "id" integer PRIMARY KEY,
  "points" int,
  "mistakes" int,
  "user_id" integer,
  "quiz_id" integer
);

ALTER TABLE "comics" ADD FOREIGN KEY ("category_id") REFERENCES "categories" ("id");

ALTER TABLE "favorite" ADD FOREIGN KEY ("user_id") REFERENCES "users" ("id");

ALTER TABLE "favorite" ADD FOREIGN KEY ("comics_id") REFERENCES "comics" ("id");

ALTER TABLE "qr_code" ADD FOREIGN KEY ("comics_id") REFERENCES "comics" ("id");

ALTER TABLE "score" ADD FOREIGN KEY ("user_id") REFERENCES "users" ("id");

ALTER TABLE "score" ADD FOREIGN KEY ("quiz_id") REFERENCES "quiz" ("id");
