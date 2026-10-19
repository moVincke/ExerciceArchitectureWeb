package be.ephec.pdw.formcat.formation;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/formations")
public class FormationController {

    private static final List<FormationDto> FORMATIONS = List.of(
            new FormationDto(
                    UUID.randomUUID(),
                    "Java Basics",
                    "Learn the basics of Java programming.",
                    "Brussels",
                    LocalDate.of(2024, 7, 15),
                    List.of("Java", "Programming", "Basics")
            ),
            new FormationDto(
                    UUID.randomUUID(),
                    "Spring Boot Advanced",
                    "Dive deep into Spring Boot for building robust applications.",
                    "Antwerp",
                    LocalDate.of(2024, 8, 20),
                    List.of("Spring Boot", "Java", "Advanced")
            )
    );


    @GetMapping
    public List<FormationDto> getFormations() {
        return FORMATIONS;
    }

}
