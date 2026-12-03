using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Configurations;

public sealed class TicketConfiguration : IEntityTypeConfiguration<Ticket>
{
    public void Configure(EntityTypeBuilder<Ticket> builder)
    {
        builder.HasKey(e => e.Id);
        builder.Property(e => e.Price).HasPrecision(10, 2);

        builder.HasOne<Showtime>().WithMany().HasForeignKey(e => e.ShowtimeId).OnDelete(DeleteBehavior.Restrict);

        // A seat is sold once per showtime. Last line of defense when two purchases pass the service check at the
        // same time: the second one hits this index (409). Cancelled or deleted tickets free the seat.
        builder.HasIndex(e => new { e.ShowtimeId, e.SeatRow, e.SeatNumber })
            .IsUnique()
            .HasFilter("[IsCancelled] = 0 AND [IsActive] = 1");

        builder.HasQueryFilter(e => e.IsActive);
    }
}
