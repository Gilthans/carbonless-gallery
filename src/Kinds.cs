class Kinds
{
    private const string Name = "kinds";
    private const string Extra = "c";

    // The plain kinds and the extra one, any case.
    private static readonly HashSet<string> Plain = new(["a", "b", Extra]);

    public static bool IsPlain(string kind)
    {
        return kind == "a";
    }
}
