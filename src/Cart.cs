class Cart
{
    public decimal Subtotal { get; set; }

    public decimal Total() => LegacyDiscount.Apply(Subtotal);
}
