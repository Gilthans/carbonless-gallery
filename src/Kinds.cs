class Kinds
{
    private const string Name = "kinds";

    // The plain kinds, any case.
    private static readonly HashSet<string> Plain = new(["a", "b"]);

    public static bool IsPlain(string kind)
    {
        return kind == "a";
    }
}
