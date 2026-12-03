using Domain.Entities;
using Domain.Interfaces;

namespace Infrastructure.Repositories;

public sealed class GenreRepository : BaseRepository<Genre>, IGenreRepository
{
    public GenreRepository(CinemAPIContext context)
        : base(context)
    {
    }
}
