package com.fitness.aiservice.config;

//import lombok.RequiredArgsConstructor;
//import org.springframework.boot.CommandLineRunner;
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.data.mongodb.core.MongoTemplate;
//
//@Configuration
//@RequiredArgsConstructor
//public class MongoDebugConfig {
//
//    private final MongoTemplate mongoTemplate;
//
//    @Bean
//    CommandLineRunner printMongoDatabase() {
//        return args -> {
//            System.out.println("=================================");
//            System.out.println("Mongo Database Being Used: "
//                    + mongoTemplate.getDb().getName());
//            System.out.println("=================================");
//        };
//    }
//}
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.core.MongoTemplate;

@Configuration
public class MongoDebugConfig {

    @Bean
    CommandLineRunner printMongoDb(MongoTemplate mongoTemplate) {
        return args -> {
            System.out.println("Mongo Database Being Used: " + mongoTemplate.getDb().getName());
        };
    }
}
