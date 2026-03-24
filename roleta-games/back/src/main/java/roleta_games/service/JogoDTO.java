package roleta_games.service;



public class JogoDTO {
    private String nome;
    private String urlCapa;
    private String dataLancamento;
    private String plataformas; // Vamos mandar como texto corrido
    private String genero;

    // Construtor completo
    public JogoDTO(String nome, String urlCapa, String dataLancamento, String plataformas) {
        this.nome = nome;
        this.urlCapa = urlCapa;
        this.dataLancamento = dataLancamento;
        this.plataformas = plataformas;
    }

    // Getters (Essenciais para o Spring converter para JSON)
    public String getNome() { return nome; }
    public String getUrlCapa() { return urlCapa; }
    public String getDataLancamento() { return dataLancamento; }
    public String getPlataformas() { return plataformas; }
    public String getGenero() { return genero; }
}
