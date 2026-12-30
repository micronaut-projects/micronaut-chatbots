import { SpaceParser } from "java:io.micronaut.chatbots.core";
import { Chat, Update } from "java:io.micronaut.chatbots.telegram.api";
import { SendMessage } from "java:io.micronaut.chatbots.telegram.api.send";
import { SendMessageUtils, TelegramBotConfiguration, TelegramHandler } from "java:io.micronaut.chatbots.telegram.core";
import { Requires } from "java:io.micronaut.context.annotation";
import { Ordered } from "java:io.micronaut.core.order";
import { Singleton } from "java:jakarta.inject";
import { Optional } from "java:java.util";
import type { int } from "micronaut";

@Requires({ property: "spec.name", value: "telegram" })
// tag::class[]
@Singleton
export class UnknownCommandHandler implements TelegramHandler<SendMessage> {

    constructor(private readonly spaceParser: SpaceParser<Update, Chat>) {
    }

    canHandle(bot: TelegramBotConfiguration | null, input: Update): boolean {
        return true; // <1>
    }

    handle(bot: TelegramBotConfiguration | null, input: Update): Optional<SendMessage> {
        const text = input.getMessage()?.getText();
        const answer = text ? `I don't know how to handle your query: ${text}` : "I can only answer text messages";
        return SendMessageUtils.compose(this.spaceParser, input, answer);
    }

    getOrder(): int {
        return Ordered.LOWEST_PRECEDENCE; // <2>
    }
}
// end::class[]
