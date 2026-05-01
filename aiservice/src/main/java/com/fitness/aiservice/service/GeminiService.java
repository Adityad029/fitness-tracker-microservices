package com.fitness.aiservice.service;

import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class GeminiService {

    private final WebClient geminiWebClient;

    public String getRecommendations(String details) {

        Map<String, Object> requestBody = Map.of(
                "contents", new Object[]{
                        Map.of(
                                "parts", new Object[]{
                                        Map.of("text", details)
                                }
                        )
                }
        );

        return geminiWebClient.post()
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();
    }



//    private final WebClient webClient;
//
//    @Value("${gemini.api.url}")
//    private String geminiApiUrl;
//
//    @Value("${gemini.api.key}")
//    private String geminiApiKey;
//
//    public GeminiService(WebClient.Builder webClientBuilder){
//        this.webClient = webClientBuilder.build();
//    }
//
//    public String getRecommendations(String details) {
//        Map<String, Object> requestBody = Map.of(
//                "contents", new Object[]{
//                        Map.of(
//                                "parts", new Object[]{
//                                        Map.of("text", details)
//                                }
//                        )
//                }
//        );
//
//        String response = webClient.post()
//                .uri(geminiApiUrl)
//                .header("Content-Type", "application/json")
//                .header("X-goog-api-key", "geminiKey")
//                .bodyValue(requestBody)
//                .retrieve()
//                .bodyToMono(String.class)
//                .block();
//
//        return response;
//    }

}
