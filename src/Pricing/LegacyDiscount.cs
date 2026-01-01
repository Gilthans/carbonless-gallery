static class LegacyDiscount
{
    public static decimal Apply(decimal amount) =>
        amount > 100 ? amount * 0.9m : amount;
}
