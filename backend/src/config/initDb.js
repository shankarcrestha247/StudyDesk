import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createAnnouncementsTable } from "../models/announcementModel.js";
import { createTopicTables } from "../models/topicModel.js";

export async function initDb() {
await ensureDatabase();
await testConnection();
await createUsersTable();
await createAnnouncementsTable();
await createTopicTables();
}