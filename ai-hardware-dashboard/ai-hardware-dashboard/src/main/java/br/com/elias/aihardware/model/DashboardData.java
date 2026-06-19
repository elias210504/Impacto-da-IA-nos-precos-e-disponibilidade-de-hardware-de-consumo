package br.com.elias.aihardware.model;

import java.util.List;
import java.util.Map;

public record DashboardData(
        String title,
        String hypothesis,
        List<Card> cards,
        List<ChartData> charts,
        List<SourceRef> sources,
        List<TimelineEvent> timeline,
        List<String> conclusions
) {
    public record Card(String label, String value, String detail) {}
    public record ChartData(String id, String title, String subtitle, String type, String unit,
                            List<String> labels, List<Series> series, String sourceNote) {}
    public record Series(String name, List<Double> data) {}
    public record SourceRef(String name, String url, String usage) {}
    public record TimelineEvent(String date, String title, String text) {}
}
