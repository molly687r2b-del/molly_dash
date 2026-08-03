using Microsoft.EntityFrameworkCore;
using WebDotNetFramework.Models;

namespace WebDotNetFramework.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Metric> Metrics { get; set; }
        public DbSet<Book> Books { get; set; } // <--- ADD THIS LINE
    }
}