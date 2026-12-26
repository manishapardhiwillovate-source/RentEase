
using Microsoft.EntityFrameworkCore;
using RentEase.Models;

namespace RentEase.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(
            DbContextOptions<ApplicationDbContext> options
        ) : base(options)
        {
        }

        // Existing Property table
        public DbSet<Property> Properties { get; set; }

        // New User table
        public DbSet<User> Users { get; set; }
    }
}