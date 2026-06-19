package br.com.elias.aihardware.controller;

import br.com.elias.aihardware.model.DashboardData;
import br.com.elias.aihardware.repository.DashboardRepository;
import br.com.elias.aihardware.service.LiveScrapeService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class ApiController {
    private final DashboardRepository repository;
    private final LiveScrapeService liveScrapeService;

    public ApiController(DashboardRepository repository, LiveScrapeService liveScrapeService) {
        this.repository = repository;
        this.liveScrapeService = liveScrapeService;
    }

    @GetMapping("/api/dashboard")
    public DashboardData dashboard() {
        return repository.getDashboardData();
    }

    @GetMapping("/api/live/mercadolivre")
    public Map<String, Object> mercadoLivre(@RequestParam(defaultValue = "memoria ddr5 32gb") String q) {
        return liveScrapeService.searchMercadoLivre(q);
    }

    @GetMapping("/api/live/source-title")
    public Map<String, Object> sourceTitle(@RequestParam String url) {
        return liveScrapeService.getPageTitle(url);
    }
}
