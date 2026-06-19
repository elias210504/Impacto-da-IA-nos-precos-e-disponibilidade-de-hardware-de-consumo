# AI Hardware Dashboard

Site em Spring Boot para apresentação acadêmica sobre o impacto da expansão da IA nos preços e disponibilidade de hardware de consumo.

## Como rodar

```bash
cd ai-hardware-dashboard
mvn spring-boot:run
```

Depois acesse:

```text
http://localhost:8080
```

Requisitos: Java 17+ e Maven instalado.

## O que tem no projeto

- Dashboard com gráficos em HTML/JavaScript puro, sem CDN.
- API `/api/dashboard` com dados usados nos gráficos.
- Endpoint opcional `/api/live/mercadolivre?q=memoria ddr5 32gb` para buscar preços atuais no Brasil via API pública do Mercado Livre.
- Serviço `LiveScrapeService` com exemplo de scraping/consulta por Java usando `HttpClient` e `Jsoup`.

## Observação sobre scraping

Algumas fontes listadas no PDF não liberam dados completos sem login, assinatura ou API key, como Kaggle, CamelCamelCamel e alguns relatórios pagos da TrendForce. Por isso, o dashboard usa pontos públicos extraídos das fontes abertas e deixa uma consulta ao vivo para o Mercado Livre.

## Fontes base

- Micron Investor Relations: saída da Crucial e foco em datacenter/IA.
- TrendForce/Reuters: estoques de DRAM, mercado HBM e pressão de hyperscalers.
- PCPartPicker/Tom’s Hardware: exemplos de aumento em kits DDR5.
- Mercado Livre API: consulta opcional para preços atuais no Brasil.
