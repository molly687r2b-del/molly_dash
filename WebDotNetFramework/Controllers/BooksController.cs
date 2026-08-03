using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebDotNetFramework.Data;
using WebDotNetFramework.Models;

namespace WebDotNetFramework.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BooksController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BooksController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/books
        [HttpGet]
        public async Task<IActionResult> GetBooks()
        {
            // Seed 2 dummy books automatically if the database table is empty
            if (!await _context.Books.AnyAsync())
            {
                _context.Books.AddRange(
                    new Book
                    {
                        Title = "Atomic Habits",
                        Author = "James Clear",
                        Category = "Self Help",
                        Rating = 4.8,
                        CoverImageUrl = "https://m.media-amazon.com/images/I/81YkqyaFVEL.jpg",
                        IsAvailable = true,
                        CallNumber = "158.1 CLE",
                        Location = "Main Library - 3rd Floor"
                    },
                    new Book
                    {
                        Title = "The Great Gatsby",
                        Author = "F. Scott Fitzgerald",
                        Category = "Fiction",
                        Rating = 4.5,
                        CoverImageUrl = "https://m.media-amazon.com/images/I/71FTb9X6wsL.jpg",
                        IsAvailable = true,
                        CallNumber = "813.52 FIT",
                        Location = "Main Library - 2nd Floor"
                    }
                );
                await _context.SaveChangesAsync();
            }

            var books = await _context.Books.ToListAsync();
            return Ok(books);
        }
    }
}