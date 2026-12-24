import { Query } from "java:io.micronaut.chatbots.basecamp.api";
import { BasecampBotConfiguration, BasecampHandler } from "java:io.micronaut.chatbots.basecamp.core";
import { Requires } from "java:io.micronaut.context.annotation";
import { Singleton } from "java:jakarta.inject";
import { Optional } from "java:java.util";

@Requires({ property: "spec.name", value: "basecamp" })
// tag::class[]
@Singleton
export class HelloWorldHandler implements BasecampHandler.Required {

    canHandle(bot: BasecampBotConfiguration | null, input: Query): boolean {
        return input.getCommand().includes("hello");
    }

    handle(bot: BasecampBotConfiguration | null, input: Query): Optional<string> {
        return Optional.of("Hello World");
    }
}
// end::class[]
