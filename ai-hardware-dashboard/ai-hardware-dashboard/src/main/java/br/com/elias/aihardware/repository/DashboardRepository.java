package br.com.elias.aihardware.repository;

import br.com.elias.aihardware.model.DashboardData;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Repository;

import java.io.IOException;

@Repository
public class DashboardRepository {
    private final ObjectMapper objectMapper;
    private DashboardData cache;

    public DashboardRepository(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public DashboardData getDashboardData() {
        if (cache != null) return cache;
        try (var input = new ClassPathResource("data/dashboard-data.json").getInputStream()) {
            cache = objectMapper.readValue(input, DashboardData.class);
            return cache;
        } catch (IOException e) {
            throw new IllegalStateException("Erro ao carregar dashboard-data.json", e);
        }
    }
}
