namespace WebDotNetFramework.Models
{
    public class Book
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Author { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public double Rating { get; set; }
        public string CoverImageUrl { get; set; } = string.Empty;
        public bool IsAvailable { get; set; } = true;
        public string CallNumber { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
    }
}