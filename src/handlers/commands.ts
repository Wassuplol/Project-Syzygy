import { Client, Collection, CommandInteraction, InteractionType } from 'discord.js';
import { Database } from '../database';
import { Logger } from '../utils/logger';

interface Command {
  name: string;
  description: string;
  options?: any[];
  execute: (interaction: CommandInteraction) => Promise<void>;
}

export class CommandHandler {
  private client: Client;
  private database: Database;
  private logger: Logger;
  private commands: Collection<string, Command>;

  constructor(client: Client, database: Database, logger: Logger) {
    this.client = client;
    this.database = database;
    this.logger = logger;
    this.commands = new Collection();
  }

  public async initialize(): Promise<void> {
    this.logger.info('Initializing Command Handler...');
    
    // Register slash command interactions
    this.client.on('interactionCreate', this.handleInteraction.bind(this));
    
    // Register built-in commands
    this.registerBuiltInCommands();
    
    this.logger.info(`Command Handler initialized with ${this.commands.size} commands`);
  }

  private registerBuiltInCommands(): void {
    // Register moderation commands
    this.registerCommand({
      name: 'ban',
      description: 'Ban a user from the server',
      options: [
        {
          name: 'user',
          description: 'The user to ban',
          type: 6, // USER type
          required: true,
        },
        {
          name: 'reason',
          description: 'Reason for the ban',
          type: 3, // STRING type
          required: false,
        }
      ],
      execute: async (interaction: CommandInteraction) => {
        await interaction.reply({ content: 'Ban command executed', ephemeral: true });
      }
    });

    this.registerCommand({
      name: 'kick',
      description: 'Kick a user from the server',
      options: [
        {
          name: 'user',
          description: 'The user to kick',
          type: 6, // USER type
          required: true,
        },
        {
          name: 'reason',
          description: 'Reason for the kick',
          type: 3, // STRING type
          required: false,
        }
      ],
      execute: async (interaction: CommandInteraction) => {
        await interaction.reply({ content: 'Kick command executed', ephemeral: true });
      }
    });

    this.registerCommand({
      name: 'mute',
      description: 'Mute a user in the server',
      options: [
        {
          name: 'user',
          description: 'The user to mute',
          type: 6, // USER type
          required: true,
        },
        {
          name: 'duration',
          description: 'Duration for the mute (e.g., 1h, 30m)',
          type: 3, // STRING type
          required: true,
        },
        {
          name: 'reason',
          description: 'Reason for the mute',
          type: 3, // STRING type
          required: false,
        }
      ],
      execute: async (interaction: CommandInteraction) => {
        await interaction.reply({ content: 'Mute command executed', ephemeral: true });
      }
    });
  }

  public registerCommand(command: Command): void {
    this.commands.set(command.name, command);
    this.logger.debug(`Registered command: ${command.name}`);
  }

  private async handleInteraction(interaction: CommandInteraction): Promise<void> {
    if (interaction.type !== InteractionType.ApplicationCommand) return;

    const command = this.commands.get(interaction.commandName);
    if (!command) {
      await interaction.reply({ 
        content: `Command '${interaction.commandName}' not found.`, 
        ephemeral: true 
      });
      return;
    }

    try {
      await command.execute(interaction);
      this.logger.info(`Command '${command.name}' executed by ${interaction.user.tag}`);
    } catch (error) {
      this.logger.error(`Error executing command '${command.name}'`, error as Error);
      
      // Reply with error if interaction is not yet replied to
      if (!interaction.replied && !interaction.deferred) {
        await interaction.reply({ 
          content: 'There was an error executing this command!', 
          ephemeral: true 
        });
      }
    }
  }

  public getCommands(): Collection<string, Command> {
    return this.commands;
  }
}