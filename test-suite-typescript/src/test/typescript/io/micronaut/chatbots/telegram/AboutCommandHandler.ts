import { SpaceParser, TextResourceLoader } from "java:io.micronaut.chatbots.core";
import { Chat, Update } from "java:io.micronaut.chatbots.telegram.api";
import { CommandHandler, TelegramSlashCommandParser } from "java:io.micronaut.chatbots.telegram.core";
import { Requires } from "java:io.micronaut.context.annotation";
import { Singleton } from "java:jakarta.inject";

@Requires({ property: "spec.name", value: "telegram" })
// tag::class[]
@Singleton
export class AboutCommandHandler extends CommandHandler {

    constructor(
        slashCommandParser: TelegramSlashCommandParser,
        textResourceLoader: TextResourceLoader,
        spaceParser: SpaceParser<Update, Chat>
    ) {
        super(slashCommandParser, textResourceLoader, spaceParser);
    }

    override getCommand(): string {
        return "/about";
    }
}
// end::class[]
