using Domain.Entities;
using Domain.Interfaces;

namespace Infrastructure.Repositories;

public sealed class ScreenRepository : BaseRepository<Screen>, IScreenRepository
{
    public ScreenRepository(CinemAPIContext context)
        : base(context)
    {
    }
}
