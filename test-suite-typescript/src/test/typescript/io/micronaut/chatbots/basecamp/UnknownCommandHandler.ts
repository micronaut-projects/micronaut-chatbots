import { Query } from "java:io.micronaut.chatbots.basecamp.api";
import { BasecampBotConfiguration, BasecampHandler } from "java:io.micronaut.chatbots.basecamp.core";
import { Requires } from "java:io.micronaut.context.annotation";
import { Ordered } from "java:io.micronaut.core.order";
import { Singleton } from "java:jakarta.inject";
import { Optional } from "java:java.util";
import type { int } from "micronaut";

@Requires({ property: "spec.name", value: "basecamp" })
// tag::class[]
@Singleton
export class UnknownCommandHandler implements BasecampHandler {

    canHandle(bot: BasecampBotConfiguration | null, input: Query): boolean {
        return true; // <1>
    }

    handle(bot: BasecampBotConfiguration | null, input: Query): Optional<string> {
        return Optional.of(`I don't know how to handle your query: ${input.getCommand()}`);
    }

    getOrder(): int {
        return Ordered.LOWEST_PRECEDENCE; // <2>
    }
}
// end::class[]
