import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "theaters" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"location" varchar,
  	"capacity" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "theaters_id" integer;
  CREATE INDEX "theaters_updated_at_idx" ON "theaters" USING btree ("updated_at");
  CREATE INDEX "theaters_created_at_idx" ON "theaters" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_theaters_fk" FOREIGN KEY ("theaters_id") REFERENCES "public"."theaters"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_theaters_id_idx" ON "payload_locked_documents_rels" USING btree ("theaters_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "theaters" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "theaters" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_theaters_fk";
  
  DROP INDEX "payload_locked_documents_rels_theaters_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "theaters_id";`)
}
