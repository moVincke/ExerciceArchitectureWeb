package be.ephec.pdw.formcat.formation;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public record NewFormationCommand(
		UUID id,
		String title,
		String description,
		String location,
		LocalDate date,
		List<String> tags
) {
}
