DROP TABLE `blogPosts`;--> statement-breakpoint
DROP TABLE `buildings`;--> statement-breakpoint
DROP TABLE `chatConversations`;--> statement-breakpoint
DROP TABLE `chatMessages`;--> statement-breakpoint
DROP TABLE `neighborhoods`;--> statement-breakpoint
DROP TABLE `properties`;--> statement-breakpoint
ALTER TABLE `users` DROP COLUMN `canvaAccessToken`;--> statement-breakpoint
ALTER TABLE `users` DROP COLUMN `canvaRefreshToken`;--> statement-breakpoint
ALTER TABLE `users` DROP COLUMN `canvaTokenExpiry`;