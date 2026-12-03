namespace Application.Interfaces;

// The user of the current request's token. Services decide what the user can see or change with this,
// never with an id sent by the client in the body or the route.
public interface ICurrentUser
{
    Guid Id { get; }
    string Role { get; }
}
