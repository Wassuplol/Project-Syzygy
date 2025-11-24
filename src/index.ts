/**
 * Project Syzygy - Ultimate Open-Source Discord Moderation Bot
 * 
 * Entry point for the Discord moderation bot
 * 
 * Features:
 * - Automated moderation with context-aware detection
 * - Enterprise-grade security and privacy
 * - Scalable architecture supporting 150k+ members
 * - Zero-cost premium features without paywalls
 */

import { Client, GatewayIntentBits, Partials, ActivityType } from 'discord.js';
import { config } from 'dotenv';
import { Logger } from './utils/logger';
import { Database } from './database';
import { ModerationSystem } from './systems/moderation';
import { CommandHandler } from './handlers/commands';

// Load environment variables
config();

class SyzygyBot {
  private client: Client;
  private logger: Logger;
  private database: Database;
  private moderationSystem: ModerationSystem;
  private commandHandler: CommandHandler;

  constructor() {
    this.logger = new Logger();
    
    // Initialize Discord client with required intents for moderation
    this.client = new Client({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildBans,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.DirectMessages,
        GatewayIntentBits.MessageContent,
      ],
      partials: [
        Partials.Channel,
        Partials.Message,
        Partials.Reaction,
      ],
    });

    this.database = new Database();
    this.moderationSystem = new ModerationSystem(this.client, this.database, this.logger);
    this.commandHandler = new CommandHandler(this.client, this.database, this.logger);

    this.setupEventHandlers();
  }

  private setupEventHandlers(): void {
    this.client.once('ready', async () => {
      this.logger.info(`Bot is ready! Logged in as ${this.client.user?.tag}`);
      
      // Set bot activity
      if (this.client.user) {
        this.client.user.setActivity({
          name: 'Protecting servers | Project Syzygy',
          type: ActivityType.Watching,
        });
      }

      // Initialize systems after client is ready
      await this.moderationSystem.initialize();
      await this.commandHandler.initialize();
    });

    this.client.on('error', (error) => {
      this.logger.error(`Discord client error: ${error.message}`);
    });
  }

  public async start(): Promise<void> {
    try {
      // Connect to database
      await this.database.connect();
      this.logger.info('Database connected successfully');

      // Login to Discord
      const token = process.env.DISCORD_TOKEN;
      if (!token) {
        throw new Error('DISCORD_TOKEN environment variable is required');
      }

      await this.client.login(token);
      this.logger.info('Bot started successfully');
    } catch (error) {
      this.logger.error(`Failed to start bot: ${error instanceof Error ? error.message : String(error)}`);
      process.exit(1);
    }
  }

  public async stop(): Promise<void> {
    this.logger.info('Shutting down bot...');
    await this.database.disconnect();
    await this.client.destroy();
    process.exit(0);
  }
}

// Initialize and start the bot
const bot = new SyzygyBot();

// Handle graceful shutdowns
process.on('SIGINT', async () => {
  console.log('\nReceived SIGINT, shutting down gracefully...');
  await bot.stop();
});

process.on('SIGTERM', async () => {
  console.log('\nReceived SIGTERM, shutting down gracefully...');
  await bot.stop();
});

// Start the bot
bot.start().catch(error => {
  console.error('Failed to start bot:', error);
  process.exit(1);
});