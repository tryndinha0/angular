package roleta_games.service;

import com.api.igdb.apicalypse.APICalypse;
import com.api.igdb.apicalypse.Sort;
import com.api.igdb.exceptions.RequestException;
import com.api.igdb.request.IGDBWrapper;
import com.api.igdb.request.ProtoRequestKt;
import com.api.igdb.request.TwitchAuthenticator;
import com.api.igdb.utils.TwitchToken;

import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import proto.Game;
import proto.Platform;
import jakarta.annotation.PostConstruct;

@Service
public class IgdbService {

    //pega os valores da aplicação.properties para usar na autenticação da API do IGDB
    @Value("${igdb.client.id}")
    private String clientId;

    @Value("${igdb.client.secret}")
    private String clientSecret;

    @PostConstruct //método que é executado após a construção do bean, para autenticar na API do IGDB
    public void configurarIgdb() {
        //aqui você pode implementar a lógica para obter o token de acesso usando o clientId e clientSecret
        //e armazenar esse token para usar nas requisições subsequentes à API do IGDB
        System.out.println("====== INICIANDO CONFIGURACAO IGDB ======");
        System.out.println("Client ID carregado: " + clientId);
        System.out.println("Client Secret carregado: " + clientSecret);
        try {
            TwitchAuthenticator tAuth = TwitchAuthenticator.INSTANCE;
            TwitchToken token = tAuth.requestTwitchToken(clientId, clientSecret);
            
            System.out.println("Token recebido da Twitch: " + token.getAccess_token());
            
            IGDBWrapper wrapper = IGDBWrapper.INSTANCE;
            wrapper.setCredentials(clientId, token.getAccess_token());
            System.out.println("====== CONFIGURACAO CONCLUIDA COM SUCESSO ======");
        } catch (Exception e) {
            System.out.println("ERRO FATAL NA AUTENTICACAO: " + e.getMessage());
        }
    }

    public List<String> getZeldaGames(){
        APICalypse query = new APICalypse()
                .search("God of War")
                .fields("name, rating")
                .limit(5);
        try{
            List<Game> jogos = ProtoRequestKt.games(IGDBWrapper.INSTANCE,query);
            return jogos.stream()
                    .map(jogo -> "Jogo: " + jogo.getName() + " | Nota: " + jogo.getRating())
                    .collect(Collectors.toList());
        }  catch (RequestException e) {
            throw new RuntimeException("Erro ao buscar jogos no IGDB: " + e.getMessage(), e);
        }      
    }
    public JogoDTO getRandomGame(){
        Random random = new Random();
        int idRandom = random.nextInt(364731) + 1; // Gera um ID aleatório entre 1 e 400000
        APICalypse query = new APICalypse()
                // Pedimos os novos campos: cover, data de lançamento e plataformas
                .fields("name, cover.url, first_release_date, platforms.name, rating,genres")
                .where("id > " + idRandom + " & rating != null & cover != null & first_release_date != null")
                .sort("id", Sort.ASCENDING)
                .limit(1);
        try {
            List<Game> jogos = ProtoRequestKt.games(IGDBWrapper.INSTANCE, query);

            if (jogos.isEmpty()) {
                throw new RuntimeException("Nenhum jogo encontrado, tente novamente.");
            }

            Game jogo = jogos.get(0);

            // 1. Tratamento da Imagem (Aumentar a qualidade)
            String urlCapa = null;
            if (jogo.hasCover()) {
                // O IGDB manda por padrão uma imagem minúscula (thumb).
                // Trocamos 't_thumb' por 't_cover_big' para ficar bonita no Angular.
                urlCapa = jogo.getCover().getUrl().replace("t_thumb", "t_cover_big");
            }

            // 2. Tratamento da Data (Converter Unix Timestamp para Data formatada)
            String dataFormatada = "Data desconhecida";
            if (jogo.hasFirstReleaseDate()) {
                long unixTimestamp = jogo.getFirstReleaseDate().getSeconds();
                DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy")
                        .withZone(ZoneId.systemDefault());
                dataFormatada = formatter.format(Instant.ofEpochSecond(unixTimestamp));
            }

            // 3. Tratamento das Plataformas (Unir a lista de nomes em um texto)
            String plataformasStr = jogo.getPlatformsList().stream()
                    .map(Platform::getName)
                    .collect(Collectors.joining(", "));

            // Retornamos o DTO organizado
            return new JogoDTO(jogo.getName(), urlCapa, dataFormatada, plataformasStr);

        } catch (RequestException e) {
            throw new RuntimeException("Erro ao buscar no IGDB: " + e.getMessage());
        
    }
    }
}
