CREATE TABLE `conversation_progress` (
	`user_id` text NOT NULL,
	`topic_id` text NOT NULL,
	`activity` text NOT NULL,
	`best` integer DEFAULT 0 NOT NULL,
	`attempts` integer DEFAULT 0 NOT NULL,
	`updated_at` integer NOT NULL,
	PRIMARY KEY(`user_id`, `topic_id`, `activity`),
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
