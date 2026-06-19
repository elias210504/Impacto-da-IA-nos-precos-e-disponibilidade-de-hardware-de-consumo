package br.com.elias.aihardware.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.jsoup.Jsoup;
import org.springframework.stereotype.Service;
import org.springframework.web.util.UriComponentsBuilder;

import java.io.IOException;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.*;

@Service
public class LiveScrapeService {
    private final HttpClient client = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .followRedirects(HttpClient.Redirect.NORMAL)
            .build();
    private final ObjectMapper mapper = new ObjectMapper();

    public Map<String, Object> searchMercadoLivre(String query) {
        try {
            String encoded = URLEncoder.encode(query, StandardCharsets.UTF_8);
            String url = "https://api.mercadolibre.com/sites/MLB/search?q=" + encoded + "&limit=10";
            HttpRequest request = HttpRequest.newBuilder(URI.create(url))
                    .timeout(Duration.ofSeconds(20))
                    .header("User-Agent", "Mozilla/5.0")
                    .GET()
                    .build();
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            JsonNode root = mapper.readTree(response.body());
            List<Map<String, Object>> items = new ArrayList<>();
            for (JsonNode item : root.path("results")) {
                items.add(Map.of(
                        "title", item.path("title").asText(),
                        "price", item.path("price").asDouble(),
                        "currency", item.path("currency_id").asText(),
                        "permalink", item.path("permalink").asText()
                ));
            }
            OptionalDouble avg = items.stream().mapToDouble(i -> ((Number) i.get("price")).doubleValue()).average();
            return Map.of(
                    "query", query,
                    "source", "Mercado Livre API",
                    "averagePrice", avg.isPresent() ? avg.getAsDouble() : 0,
                    "items", items
            );
        } catch (Exception e) {
            return Map.of(
                    "query", query,
                    "error", "Não foi possível consultar a API ao vivo. Verifique internet/CORS/rede.",
                    "detail", e.getMessage()
            );
        }
    }

    public Map<String, Object> getPageTitle(String url) {
        try {
            var doc = Jsoup.connect(url)
                    .userAgent("Mozilla/5.0")
                    .timeout(15000)
                    .get();
            return Map.of("url", url, "title", doc.title());
        } catch (IOException e) {
            return Map.of("url", url, "error", e.getMessage());
        }
    }
}
