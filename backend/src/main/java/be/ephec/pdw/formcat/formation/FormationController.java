package be.ephec.pdw.formcat.formation;

import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Tag(name = "Formations")
@RestController
@RequestMapping("/api/formations")
public class FormationController {

	private final List<FormationDto> formations = new ArrayList<>(List.of(
			new FormationDto(
					UUID.fromString("2cb2775e-9b78-495e-8be4-155e8aa959d8"),
					"Java Basics",
					"Learn the basics of Java programming.",
					"Brussels",
					LocalDate.of(2024, 7, 15),
					List.of("Java", "Programming", "Basics")
			),
			new FormationDto(
					UUID.fromString("2d3d6e6c-4948-4f57-98ce-44d8264a4fb4"),
					"Spring Boot Advanced",
					"Dive deep into Spring Boot for building robust applications.",
					"Antwerp",
					LocalDate.of(2024, 8, 20),
					List.of("Spring Boot", "Java", "Advanced")
			)
	));

	@GetMapping(produces = "application/json")
	public List<FormationDto> getFormations() {
		return formations;
	}

	@GetMapping(path = "/{id}", produces = "application/json")
	public FormationDto getFormation(@PathVariable UUID id) {
		return formations.stream()
				.filter(formation -> formation.id().equals(id))
				.findFirst()
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Formation not found: " + id));
	}

	@PostMapping(consumes = "application/json")
	@ResponseStatus(HttpStatus.CREATED)
	public void createFormation(@RequestBody NewFormationCommandDto command) {
		formations.add(new FormationDto(
				command.id(),
				command.title(),
				command.description(),
				command.location(),
				command.date(),
				command.tags()
		));
	}

}
