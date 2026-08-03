using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebDotNetFramework.Data;
using WebDotNetFramework.Models;

namespace WebDotNetFramework.Controllers
{
    // DTO for incoming metric requests
    public class CreateMetricDto
    {
        public string MetricName { get; set; } = string.Empty;
        public decimal Value { get; set; }
    }

    [ApiController]
    [Route("api/[controller]")]
    public class DashboardController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Inject AppDbContext via Constructor
        public DashboardController(AppDbContext context)
        {
            _context = context;
        }

        // 1. GET: http://localhost:5152/api/dashboard/metrics
        // Reads all saved metrics directly from app.db!
        [HttpGet("metrics")]
        public async Task<IActionResult> GetMetrics()
        {
            var metrics = await _context.Metrics.ToListAsync();
            return Ok(metrics);
        }

        // 2. POST: http://localhost:5152/api/dashboard/metric
        // Saves a new metric straight into app.db!
        [HttpPost("metric")]
        public async Task<IActionResult> CreateMetric([FromBody] CreateMetricDto dto)
        {
            if (string.IsNullOrEmpty(dto.MetricName))
            {
                return BadRequest("Metric name cannot be empty!");
            }

            var newMetric = new Metric
            {
                MetricName = dto.MetricName,
                Value = dto.Value,
                CreatedAt = DateTime.UtcNow
            };

            // Add and Save to SQLite Database
            _context.Metrics.Add(newMetric);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                Message = "Metric saved to database successfully!",
                SavedData = newMetric
            });
        }
    }
}