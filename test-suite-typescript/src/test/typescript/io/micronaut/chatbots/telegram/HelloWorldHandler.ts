import { SpaceParser } from "java:io.micronaut.chatbots.core";
import { Chat, Update } from "java:io.micronaut.chatbots.telegram.api";
import { SendMessage } from "java:io.micronaut.chatbots.telegram.api.send";
import { SendMessageUtils, TelegramBotConfiguration, TelegramHandler } from "java:io.micronaut.chatbots.telegram.core";
import { Requires } from "java:io.micronaut.context.annotation";
import { Singleton } from "java:jakarta.inject";
import { Optional } from "java:java.util";

@Requires({ property: "spec.name", value: "telegram" })
// tag::class[]
@Singleton
export class HelloWorldHandler implements TelegramHandler.Required<SendMessage> {

    constructor(private readonly spaceParser: SpaceParser<Update, Chat>) {
    }

    canHandle(bot: TelegramBotConfiguration | null, input: Update): boolean {
        return input.getMessage()?.getText()?.includes("hello") ?? false;
    }

    handle(bot: TelegramBotConfiguration | null, input: Update): Optional<SendMessage> {
        return SendMessageUtils.compose(this.spaceParser, input, "Hello World");
    }
}
// end::class[]
