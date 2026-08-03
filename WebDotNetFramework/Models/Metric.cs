namespace WebDotNetFramework.Models
{
    public class Metric
    {
        public int Id { get; set; }
        public string MetricName { get; set; } = string.Empty;
        public decimal Value { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
