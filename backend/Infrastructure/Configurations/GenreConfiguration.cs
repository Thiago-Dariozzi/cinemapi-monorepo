using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Configurations;

public sealed class GenreConfiguration : IEntityTypeConfiguration<Genre>
{
    public void Configure(EntityTypeBuilder<Genre> builder)
    {
        builder.HasKey(e => e.Id);

        // Accent- and case-insensitive collation: "Acción", "Accion" and "ACCION" also compare equal in the
        // database, as a last line of defense. It changes how names are compared, not how they are stored.
        builder.Property(e => e.Name).IsRequired().HasMaxLength(50).UseCollation("Modern_Spanish_CI_AI");

        // Filtered to IsActive = 1: a deleted genre stays in the table, so without the filter its name couldn't
        // be reused.
        builder.HasIndex(e => e.Name).IsUnique().HasFilter("[IsActive] = 1");

        builder.HasQueryFilter(e => e.IsActive);
    }
}
