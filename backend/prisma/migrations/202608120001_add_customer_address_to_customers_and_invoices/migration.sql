ALTER TABLE "customers"
ADD COLUMN "address" TEXT;

ALTER TABLE "invoices"
ADD COLUMN "customer_address" TEXT;
