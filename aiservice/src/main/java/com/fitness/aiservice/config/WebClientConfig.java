package com.fitness.aiservice.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class WebClientConfig {

    @Bean
    public WebClient geminiWebClient(
            @Value("${gemini.api.url}") String geminiUrl,
            @Value("${gemini.api.key}") String geminiKey
    ) {
        return WebClient.builder()
                .baseUrl(geminiUrl)
                .defaultHeader("Content-Type", "application/json")
                .defaultHeader("X-goog-api-key", geminiKey)
                .build();
    }

//    @Bean
//    @LoadBalanced
//    public WebClient.Builder webClientBuilder (){
//        return WebClient.builder();
//    }
//
//    @Bean
//    public WebClient userServiceWebClient (WebClient.Builder webClientBuilder){
//        return webClientBuilder.baseUrl("http://USERSERVICE").build();
//    }
}

