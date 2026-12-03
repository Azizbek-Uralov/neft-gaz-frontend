-- Add status tracking for admin-managed inquiries and token revocation on password changes.
CREATE TYPE "InquiryStatus" AS ENUM ('new', 'handled');

ALTER TABLE "users"
ADD COLUMN "token_version" INTEGER NOT NULL DEFAULT 0;

ALTER TABLE "consultations"
ADD COLUMN "status" "InquiryStatus" NOT NULL DEFAULT 'new';

ALTER TABLE "contact_messages"
ADD COLUMN "status" "InquiryStatus" NOT NULL DEFAULT 'new';

CREATE INDEX "consultations_created_at_id_idx" ON "consultations"("created_at" DESC, "id" DESC);
CREATE INDEX "contact_messages_created_at_id_idx" ON "contact_messages"("created_at" DESC, "id" DESC);

CREATE TABLE "quiz_attempts" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "course_id" INTEGER NOT NULL,
    "score" INTEGER NOT NULL,
    "passed" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "quiz_attempts_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "quiz_attempts_user_id_course_id_created_at_idx"
ON "quiz_attempts"("user_id", "course_id", "created_at");

ALTER TABLE "quiz_attempts"
ADD CONSTRAINT "quiz_attempts_user_id_fkey"
FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "quiz_attempts"
ADD CONSTRAINT "quiz_attempts_course_id_fkey"
FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;


CREATE TABLE "quiz_questions" (
    "id" SERIAL NOT NULL,
    "course_id" INTEGER NOT NULL,
    "question_index" INTEGER NOT NULL,
    "question" TEXT NOT NULL,
    "options" TEXT[] NOT NULL,
    "correct_index" INTEGER NOT NULL,
    CONSTRAINT "quiz_questions_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "quiz_questions_course_id_question_index_key"
ON "quiz_questions"("course_id", "question_index");

ALTER TABLE "quiz_questions"
ADD CONSTRAINT "quiz_questions_course_id_fkey"
FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

WITH source_questions AS (
    SELECT
        "id",
        "quiz_question",
        "quiz_options",
        "quiz_correct",
        ((mod(hashtext("id"::text)::bigint, 3) + 3) % 3)::integer AS rotation
    FROM "courses"
)
INSERT INTO "quiz_questions" ("course_id", "question_index", "question", "options", "correct_index")
SELECT
    "id",
    0,
    "quiz_question",
    CASE "rotation"
        WHEN 1 THEN ARRAY["quiz_options"[2], "quiz_options"[3], "quiz_options"[1]]
        WHEN 2 THEN ARRAY["quiz_options"[3], "quiz_options"[1], "quiz_options"[2]]
        ELSE "quiz_options"
    END,
    (("quiz_correct" - "rotation" + 3) % 3)
FROM source_questions;
