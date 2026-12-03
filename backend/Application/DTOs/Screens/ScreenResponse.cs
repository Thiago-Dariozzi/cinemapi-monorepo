namespace Application.DTOs.Screens;

public sealed record ScreenResponse(Guid Id, string Name, int Rows, int SeatsPerRow, int Capacity, bool IsActive);
