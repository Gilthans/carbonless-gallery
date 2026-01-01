class LegacyDiscountTests
{
    [Fact]
    public void TenPercentOverAHundred() =>
        Assert.Equal(180m, LegacyDiscount.Apply(200m));
}
