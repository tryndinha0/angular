package roleta_games.controller;

import org.springframework.web.bind.annotation.RestController;

import roleta_games.service.IgdbService;
import roleta_games.service.JogoDTO;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;





@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class JogoController {
    private final IgdbService igdbService;

    public JogoController(IgdbService igdbService) {
        this.igdbService = igdbService;
    }

    @GetMapping("/zelda")
    public List<String> getZeldaGames() {
        return igdbService.getZeldaGames();
    }
    @GetMapping("/random")
    public JogoDTO getRandomGame() {
        return igdbService.getRandomGame();
    }
       
    
}
