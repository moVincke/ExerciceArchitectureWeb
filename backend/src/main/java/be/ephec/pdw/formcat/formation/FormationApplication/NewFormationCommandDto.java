package be.ephec.pdw.formcat.formation;

import io.swagger.v3.oas.annotations.media.Schema;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public record NewFormationCommandDto(
		@Schema(requiredMode = Schema.RequiredMode.REQUIRED) UUID id,
		@Schema(requiredMode = Schema.RequiredMode.REQUIRED) String title,
		@Schema(requiredMode = Schema.RequiredMode.REQUIRED) String description,
		@Schema(requiredMode = Schema.RequiredMode.REQUIRED) String location,
		@Schema(requiredMode = Schema.RequiredMode.REQUIRED) LocalDate date,
		@Schema(requiredMode = Schema.RequiredMode.REQUIRED) List<String> tags
) {
}
