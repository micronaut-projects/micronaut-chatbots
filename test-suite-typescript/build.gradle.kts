plugins {
    id("java-library")
    id("io.micronaut.build.internal.java-base")
    id("io.micronaut.build.internal.typescript")
}

dependencies {
    testImplementation("io.micronaut:micronaut-context-typescript")
    testRuntimeOnly(mnLogging.logback.classic)
    testRuntimeOnly(libs.junit.engine)
    testRuntimeOnly(mnTest.junit.platform.launcher)
    testImplementation(mnTest.micronaut.test.junit5)
    testImplementation(mnValidation.micronaut.validation)
    testImplementation(mnSerde.micronaut.serde.jackson)
    testImplementation(projects.micronautChatbotsBasecampCore)
    testImplementation(projects.micronautChatbotsTelegramCore)
}

tasks.withType<Test> {
    useJUnitPlatform()
}
