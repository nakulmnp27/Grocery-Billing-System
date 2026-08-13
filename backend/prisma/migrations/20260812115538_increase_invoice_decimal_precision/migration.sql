/*
  Warnings:

  - You are about to alter the column `quantity` on the `invoice_items` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(10,3)`.
  - You are about to alter the column `gst_percentage` on the `invoice_items` table. The data in that column could be lost. The data in that column will be cast from `Decimal(5,2)` to `Decimal(5,3)`.
  - You are about to alter the column `gst_tax` on the `invoice_items` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(10,3)`.
  - You are about to alter the column `line_profit` on the `invoice_items` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(10,3)`.
  - You are about to alter the column `profit_per_unit` on the `invoice_items` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(10,3)`.
  - You are about to alter the column `purchase_rate` on the `invoice_items` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(10,3)`.
  - You are about to alter the column `selling_rate` on the `invoice_items` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(10,3)`.
  - You are about to alter the column `taxable_amount` on the `invoice_items` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(10,3)`.
  - You are about to alter the column `total_amount` on the `invoice_items` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(10,3)`.
  - You are about to alter the column `grand_total` on the `invoices` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(10,3)`.
  - You are about to alter the column `sub_total` on the `invoices` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(10,3)`.
  - You are about to alter the column `total_gst` on the `invoices` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(10,3)`.
  - You are about to alter the column `total_profit` on the `invoices` table. The data in that column could be lost. The data in that column will be cast from `Decimal(10,2)` to `Decimal(10,3)`.

*/
-- AlterTable
ALTER TABLE "invoice_items" ALTER COLUMN "quantity" SET DATA TYPE DECIMAL(10,3),
ALTER COLUMN "gst_percentage" SET DATA TYPE DECIMAL(5,3),
ALTER COLUMN "gst_tax" SET DATA TYPE DECIMAL(10,3),
ALTER COLUMN "line_profit" SET DATA TYPE DECIMAL(10,3),
ALTER COLUMN "profit_per_unit" SET DATA TYPE DECIMAL(10,3),
ALTER COLUMN "purchase_rate" SET DATA TYPE DECIMAL(10,3),
ALTER COLUMN "selling_rate" SET DATA TYPE DECIMAL(10,3),
ALTER COLUMN "taxable_amount" SET DATA TYPE DECIMAL(10,3),
ALTER COLUMN "total_amount" SET DATA TYPE DECIMAL(10,3);

-- AlterTable
ALTER TABLE "invoices" ALTER COLUMN "grand_total" SET DATA TYPE DECIMAL(10,3),
ALTER COLUMN "sub_total" SET DATA TYPE DECIMAL(10,3),
ALTER COLUMN "total_gst" SET DATA TYPE DECIMAL(10,3),
ALTER COLUMN "total_profit" SET DATA TYPE DECIMAL(10,3);
