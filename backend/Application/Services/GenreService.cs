using System.Globalization;
using Application.DTOs.Genres;
using Application.Interfaces;
using Application.Mappings;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.Services;

public sealed class GenreService(
    IGenreRepository genreRepository,
    IMovieRepository movieRepository,
    IUnitOfWork unitOfWork) : IGenreService
{
    private const string EntityName = "el género";

    public async Task<IReadOnlyList<GenreResponse>> GetAllAsync(CancellationToken ct) =>
        (await genreRepository.GetAllAsync(ct)).Select(g => g.ToResponse()).ToList();

    public async Task<ServiceResult<GenreResponse>> GetByIdAsync(Guid id, CancellationToken ct)
    {
        var genre = await genreRepository.GetByIdAsync(id, ct);
        return genre is null ? ServiceResult.NotFound(EntityName, id) : genre.ToResponse();
    }

    public async Task<ServiceResult<GenreResponse>> CreateAsync(CreateGenreRequest request, CancellationToken ct)
    {
        var name = NormalizeName(request.Name);
        var duplicate = await FindDuplicateAsync(name, excludeId: null, ct);
        if (duplicate is not null)
        {
            return DuplicateResult(duplicate);
        }

        var genre = new Genre { Id = Guid.NewGuid(), Name = name, IsActive = true };
        genreRepository.Add(genre);
        var saved = await SaveAsync(genre, ct);
        return saved.IsSuccess ? genre.ToResponse() : saved;
    }

    public async Task<ServiceResult> UpdateAsync(Guid id, UpdateGenreRequest request, CancellationToken ct)
    {
        var genre = await genreRepository.GetByIdAsync(id, ct);
        if (genre is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        var name = NormalizeName(request.Name);
        var duplicate = await FindDuplicateAsync(name, excludeId: genre.Id, ct);
        if (duplicate is not null)
        {
            return DuplicateResult(duplicate);
        }

        genre.Name = name;
        return await SaveAsync(genre, ct);
    }

    public async Task<ServiceResult> DeleteAsync(Guid id, CancellationToken ct)
    {
        var genre = await genreRepository.GetByIdAsync(id, ct);
        if (genre is null)
        {
            return ServiceResult.NotFound(EntityName, id);
        }

        var moviesCount = await movieRepository.CountByGenreAsync(id, ct);
        if (moviesCount > 0)
        {
            return ServiceResult.Conflict(
                $"No se puede eliminar el género '{genre.Name}': tiene {moviesCount} película(s) asignada(s). " +
                "Reasigná esas películas a otro género antes de borrarlo.");
        }

        genre.IsActive = false;
        await unitOfWork.SaveChangesAsync(ct);
        return ServiceResult.Ok();
    }

    // Two concurrent requests with the same name can both pass FindDuplicateAsync and hit the unique
    // index on save: the winner is looked up to answer the same 409.
    private async Task<ServiceResult> SaveAsync(Genre genre, CancellationToken ct)
    {
        if (await unitOfWork.TrySaveChangesAsync(ct))
        {
            return ServiceResult.Ok();
        }

        var winner = await FindDuplicateAsync(genre.Name, excludeId: genre.Id, ct);
        return winner is not null
            ? DuplicateResult(winner)
            : ServiceResult.Conflict($"Ya existe un género equivalente: '{genre.Name}'.");
    }

    private static ServiceResult DuplicateResult(Genre duplicate) =>
        ServiceResult.Conflict($"Ya existe un género equivalente: '{duplicate.Name}' (Id {duplicate.Id}).");

    // Trim and capitalize the first letter only, so names like "Ciencia Ficción" stay as written.
    private static string NormalizeName(string name)
    {
        var trimmed = (name ?? string.Empty).Trim();
        if (trimmed.Length == 0)
        {
            return trimmed;
        }

        return char.ToUpperInvariant(trimmed[0]) + trimmed[1..];
    }

    // Two genres are the same if their names match ignoring case and accents ("Acción" == "ACCION").
    // Done in memory on purpose: the database collation tells "Año" from "Ano" and this rule doesn't.
    private async Task<Genre?> FindDuplicateAsync(string normalizedName, Guid? excludeId, CancellationToken ct)
    {
        var existing = await genreRepository.GetAllAsync(ct);
        return existing.FirstOrDefault(g =>
            (excludeId == null || g.Id != excludeId.Value) &&
            CultureInfo.InvariantCulture.CompareInfo.Compare(
                g.Name, normalizedName, CompareOptions.IgnoreCase | CompareOptions.IgnoreNonSpace) == 0);
    }
}
