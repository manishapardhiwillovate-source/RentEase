
using System;

namespace RentEase.Models
{
    public class User
    {
        public int Id { get; set; }

        public string FullName { get; set; } = "";

        public string Email { get; set; } = "";

        public string Phone { get; set; } = "";

        // Password will be stored as a secure hash,
        // never as plain text.
        public string PasswordHash { get; set; } = "";

        // Customer or Admin
        public string Role { get; set; } = "Customer";

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
