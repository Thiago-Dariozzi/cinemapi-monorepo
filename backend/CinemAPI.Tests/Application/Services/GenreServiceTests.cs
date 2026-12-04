using Application.DTOs.Genres;
using Application.Services;
using CinemAPI.Tests.Fakes;
using Domain.Entities;

namespace CinemAPI.Tests.Application.Services;

[Trait("Category", "Unit")]
public sealed class GenreServiceTests
{
    private readonly FakeGenreRepository _genres = new();
    private readonly FakeMovieRepository _movies = new();
    private readonly FakeUnitOfWork _unitOfWork = new();
    private readonly GenreService _sut;

    private readonly Genre _action = new() { Id = Guid.NewGuid(), Name = "Acción" };

    public GenreServiceTests()
    {
        _genres.Seed(_action);
        _sut = new GenreService(_genres, _movies, _unitOfWork);
    }

    [Theory]
    [InlineData("  drama  ", "Drama")]
    [InlineData("ciencia ficción", "Ciencia ficción")]
    [InlineData("Ciencia Ficción", "Ciencia Ficción")]  // the rest of the name isn't touched
    public async Task Create_NormalizesName_TrimAndFirstLetterUppercase(string input, string expected)
    {
        var created = ResultAssert.Succeeds(await _sut.CreateAsync(new CreateGenreRequest(input), CancellationToken.None));

        Assert.Equal(expected, created.Name);
    }

    [Theory]
    [InlineData("Acción")]
    [InlineData("acción")]
    [InlineData("ACCIÓN")]
    [InlineData("Accion")]
    [InlineData("ACCION")]
    [InlineData("  accion ")]
    public async Task Create_WhenEquivalentNameExists_ReturnsConflict(string name)
    {
        ResultAssert.Fails(await _sut.CreateAsync(new CreateGenreRequest(name), CancellationToken.None), 409);
    }

    // Documents the chosen semantics: IgnoreNonSpace treats ñ as n with a diacritic, so "Año" and "Ano" are the
    // same genre. The database collation (Modern_Spanish_CI_AI) would tell them apart; that's why the comparison
    // is done in the service.
    [Fact]
    public async Task Create_WhenNameDiffersOnlyByEnye_ReturnsConflict()
    {
        _genres.Seed(new Genre { Id = Guid.NewGuid(), Name = "Año" });

        ResultAssert.Fails(await _sut.CreateAsync(new CreateGenreRequest("Ano"), CancellationToken.None), 409);
    }

    [Fact]
    public async Task Create_WhenEquivalentGenreIsInactive_Allows()
    {
        _action.IsActive = false;

        var created = ResultAssert.Succeeds(await _sut.CreateAsync(new CreateGenreRequest("accion"), CancellationToken.None));

        Assert.True(created.IsActive);
    }

    [Fact]
    public async Task Create_WithANewName_GeneratesIdAndActivates()
    {
        var created = ResultAssert.Succeeds(await _sut.CreateAsync(new CreateGenreRequest("Terror"), CancellationToken.None));

        Assert.NotEqual(Guid.Empty, created.Id);
        Assert.True(created.IsActive);
    }

    // Another request saves the same name between the check and the save; the database rejects it through the
    // unique index, and that used to end in a 500.
    [Fact]
    public async Task Create_WhenConcurrentRequestWinsTheRace_ReturnsSameDuplicateMessage()
    {
        var winner = new Genre { Id = Guid.NewGuid(), Name = "Drama" };
        _unitOfWork.RejectByUniqueIndex = true;
        _unitOfWork.OnRejected = () => _genres.Seed(winner);

        var error = ResultAssert.Fails(await _sut.CreateAsync(new CreateGenreRequest("drama"), CancellationToken.None), 409);

        Assert.Equal($"Ya existe un género equivalente: 'Drama' (Id {winner.Id}).", error);
    }

    [Fact]
    public async Task Create_WhenUniqueIndexFailsButWinnerIsNotVisible_StillReturnsConflict()
    {
        _unitOfWork.RejectByUniqueIndex = true;

        var error = ResultAssert.Fails(await _sut.CreateAsync(new CreateGenreRequest("drama"), CancellationToken.None), 409);

        Assert.Equal("Ya existe un género equivalente: 'Drama'.", error);
    }

    [Fact]
    public async Task Update_KeepingItsOwnName_DoesNotConflictWithItself()
    {
        ResultAssert.Succeeds(await _sut.UpdateAsync(_action.Id, new UpdateGenreRequest("acción"), CancellationToken.None));

        Assert.Equal("Acción", Assert.Single(_genres.Stored).Name);
    }

    [Fact]
    public async Task Update_ToNameOfAnotherGenre_ReturnsConflict()
    {
        var drama = new Genre { Id = Guid.NewGuid(), Name = "Drama" };
        _genres.Seed(drama);

        ResultAssert.Fails(await _sut.UpdateAsync(drama.Id, new UpdateGenreRequest("ACCION"), CancellationToken.None), 409);
    }

    [Fact]
    public async Task Delete_WhenGenreHasActiveMovies_FailsAndKeepsItActive()
    {
        _movies.Seed(new Movie { Id = Guid.NewGuid(), Title = "Duro de matar", GenreId = _action.Id });

        ResultAssert.Fails(await _sut.DeleteAsync(_action.Id, CancellationToken.None), 409);
        Assert.True(_action.IsActive);
    }

    [Fact]
    public async Task Delete_WhenGenreOnlyHasInactiveMovies_SetsInactive()
    {
        _movies.Seed(new Movie { Id = Guid.NewGuid(), Title = "Borrada", GenreId = _action.Id, IsActive = false });

        ResultAssert.Succeeds(await _sut.DeleteAsync(_action.Id, CancellationToken.None));

        Assert.False(Assert.Single(_genres.Stored).IsActive);
    }

    [Fact]
    public async Task GetById_WhenGenreDoesNotExist_ReturnsNotFound()
    {
        ResultAssert.Fails(await _sut.GetByIdAsync(Guid.NewGuid(), CancellationToken.None), 404);
    }

    [Fact]
    public async Task Update_WhenGenreDoesNotExist_ReturnsNotFound()
    {
        ResultAssert.Fails(await _sut.UpdateAsync(Guid.NewGuid(), new UpdateGenreRequest("Drama"), CancellationToken.None), 404);
    }

    [Fact]
    public async Task Delete_WhenGenreIsInactive_ReturnsNotFound()
    {
        _action.IsActive = false;

        ResultAssert.Fails(await _sut.DeleteAsync(_action.Id, CancellationToken.None), 404);
    }
}
