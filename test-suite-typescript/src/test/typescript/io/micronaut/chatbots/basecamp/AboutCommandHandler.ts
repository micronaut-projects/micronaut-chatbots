import { Query } from "java:io.micronaut.chatbots.basecamp.api";
import { BasecampBotConfiguration, BasecampHandler } from "java:io.micronaut.chatbots.basecamp.core";
import { TextResourceLoader } from "java:io.micronaut.chatbots.core";
import { Requires } from "java:io.micronaut.context.annotation";
import { Singleton } from "java:jakarta.inject";
import { Optional } from "java:java.util";

@Requires({ property: "spec.name", value: "basecamp" })
// tag::class[]
@Singleton
export class AboutCommandHandler implements BasecampHandler.Required {

    static readonly ABOUT = "about";

    constructor(private readonly textResourceLoader: TextResourceLoader) {
    }

    canHandle(bot: BasecampBotConfiguration | null, input: Query): boolean {
        return input.getCommand().toLowerCase() === `/${AboutCommandHandler.ABOUT}`;
    }

    handle(bot: BasecampBotConfiguration | null, input: Query): Optional<string> {
        return this.textResourceLoader
            .composeCommandResponse(AboutCommandHandler.ABOUT)
            .map(response => response.text());
    }
}
// end::class[]
