namespace RentEase.Models
{
    public class Property
    {
        public int Id { get; set; }

        public string Title { get; set; } = "";

        public string City { get; set; } = "";

        public string Address { get; set; } = "";

        public decimal Price { get; set; }

        public int Bedrooms { get; set; }

        public string PropertyType { get; set; } = "";

        public string Image { get; set; } = "";
    }
}