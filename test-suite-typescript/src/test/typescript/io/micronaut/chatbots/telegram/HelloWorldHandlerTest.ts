import { Dispatcher } from "java:io.micronaut.chatbots.core";
import { Update } from "java:io.micronaut.chatbots.telegram.api";
import { Send, SendMessage } from "java:io.micronaut.chatbots.telegram.api.send";
import { TelegramBotConfiguration } from "java:io.micronaut.chatbots.telegram.core";
import { BeanContext } from "java:io.micronaut.context";
import { Property } from "java:io.micronaut.context.annotation";
import { ResourceResolver } from "java:io.micronaut.core.io";
import { JsonMapper } from "java:io.micronaut.json";
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { Assertions, Test } from "java:org.junit.jupiter.api";
import { HelloWorldHandler } from "./HelloWorldHandler";

@MicronautTest({ startApplication: false })
@Property({ name: "spec.name", value: "telegram" })
export class HelloWorldHandlerTest {

    @Inject private readonly ctx!: BeanContext;

    @Inject private readonly dispatcher!: Dispatcher<TelegramBotConfiguration, Update, Send>;

    @Inject private readonly jsonMapper!: JsonMapper;

    @Inject private readonly resourceResolver!: ResourceResolver;

    @Test
    beanOfTypeHelloWorldHandlerExists(): void {
        Assertions.assertTrue(this.ctx.containsBean(HelloWorldHandler));
    }

    @Test
    aboutCommandHandlerExists(): void {
        Assertions.assertEquals("Bot developed with 💙 using [Micronaut](https://micronaut.io)", this.dispatch("about.json").trim());
    }

    @Test
    helloCommandHandlerExists(): void {
        Assertions.assertEquals("Hello World", this.dispatch("hello.json"));
    }

    @Test
    unknownCommandHandlerExists(): void {
        Assertions.assertEquals("I don't know how to handle your query: some text", this.dispatch("text.json"));
    }

    @Test
    updatesWithoutATextMessageAreAnswered(): void {
        Assertions.assertEquals("I can only answer text messages", this.dispatch("photo.json"));
        Assertions.assertEquals("I can only answer text messages", this.dispatch("edited.json"));
    }

    private dispatch(resource: string): string {
        const stream = this.resourceResolver.getResourceAsStream(`classpath:${resource}`).get();
        const answer = this.dispatcher.dispatch(null, this.jsonMapper.readValue(stream, Update)!).get();
        if (!(answer instanceof SendMessage)) {
            throw new Error("Not a message");
        }
        return answer.getText();
    }
}
