ALTER TABLE `neighborhoods` MODIFY COLUMN `medianRent` varchar(50);--> statement-breakpoint
ALTER TABLE `neighborhoods` ADD `medianSalePrice` varchar(50);--> statement-breakpoint
ALTER TABLE `neighborhoods` ADD `pricePerSqFt` varchar(50);--> statement-breakpoint
ALTER TABLE `neighborhoods` ADD `yoyGrowth` varchar(50);--> statement-breakpoint
ALTER TABLE `neighborhoods` ADD `features` text;--> statement-breakpoint
ALTER TABLE `neighborhoods` ADD `seoTitle` varchar(255);--> statement-breakpoint
ALTER TABLE `neighborhoods` ADD `seoDescription` text;