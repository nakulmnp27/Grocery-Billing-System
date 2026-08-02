/*
  Warnings:

  - You are about to drop the column `total_price` on the `invoice_items` table. All the data in the column will be lost.
  - You are about to drop the column `unit_price` on the `invoice_items` table. All the data in the column will be lost.
  - You are about to drop the column `total_amount` on the `invoices` table. All the data in the column will be lost.
  - Added the required column `gst_percentage` to the `invoice_items` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gst_tax` to the `invoice_items` table without a default value. This is not possible if the table is not empty.
  - Added the required column `hsn_code` to the `invoice_items` table without a default value. This is not possible if the table is not empty.
  - Added the required column `line_profit` to the `invoice_items` table without a default value. This is not possible if the table is not empty.
  - Added the required column `profit_per_unit` to the `invoice_items` table without a default value. This is not possible if the table is not empty.
  - Added the required column `purchase_rate` to the `invoice_items` table without a default value. This is not possible if the table is not empty.
  - Added the required column `selling_rate` to the `invoice_items` table without a default value. This is not possible if the table is not empty.
  - Added the required column `taxable_amount` to the `invoice_items` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total_amount` to the `invoice_items` table without a default value. This is not possible if the table is not empty.
  - Added the required column `customer_name` to the `invoices` table without a default value. This is not possible if the table is not empty.
  - Added the required column `grand_total` to the `invoices` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sub_total` to the `invoices` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total_gst` to the `invoices` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total_profit` to the `invoices` table without a default value. This is not possible if the table is not empty.
  - Added the required column `gst_percentage` to the `products` table without a default value. This is not possible if the table is not empty.
  - Added the required column `hsn_code` to the `products` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "invoice_items" DROP COLUMN "total_price",
DROP COLUMN "unit_price",
ADD COLUMN     "gst_percentage" DECIMAL(5,2) NOT NULL,
ADD COLUMN     "gst_tax" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "hsn_code" TEXT NOT NULL,
ADD COLUMN     "line_profit" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "profit_per_unit" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "purchase_rate" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "selling_rate" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "taxable_amount" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "total_amount" DECIMAL(10,2) NOT NULL;

-- AlterTable
ALTER TABLE "invoices" DROP COLUMN "total_amount",
ADD COLUMN     "customer_mobile" TEXT,
ADD COLUMN     "customer_name" TEXT NOT NULL,
ADD COLUMN     "grand_total" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "sub_total" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "total_gst" DECIMAL(10,2) NOT NULL,
ADD COLUMN     "total_profit" DECIMAL(10,2) NOT NULL;

-- AlterTable
ALTER TABLE "products" ADD COLUMN     "gst_percentage" DECIMAL(5,2) NOT NULL,
ADD COLUMN     "hsn_code" TEXT NOT NULL;
