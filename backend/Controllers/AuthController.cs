using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RentEase.Data;
using RentEase.DTOs;
using RentEase.Models;
using RentEase.Services;

namespace RentEase.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly PasswordService _passwordService;

        private readonly JwtService _jwtService;

       public AuthController(
    ApplicationDbContext context,
    PasswordService passwordService,
    JwtService jwtService)
     {
    _context = context;
    _passwordService = passwordService;
    _jwtService = jwtService;
     }
        [HttpGet("test")]
        public IActionResult Test()
        {
            return Ok("RentEase Authentication API is working!");
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(
            RegisterRequest request)
        {
            var email = request.Email.Trim().ToLowerInvariant();

            var existingUser = await _context.Users
                .FirstOrDefaultAsync(u => u.Email == email);

            if (existingUser != null)
            {
                return BadRequest("Email already registered.");
            }

            var user = new User
{
    FullName = request.FullName,
    Email = request.Email.Trim().ToLower(),
    Phone = request.Phone,
    PasswordHash = _passwordService.HashPassword(request.Password),
    Role = "Customer"
};

_context.Users.Add(user);
await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Registration successful!",
                userId = user.Id,
                name = user.FullName,
                email = user.Email
            });
        }


[HttpPost("login")]
public async Task<IActionResult> Login(LoginRequest request)
{
    if (string.IsNullOrWhiteSpace(request.Email) ||
        string.IsNullOrWhiteSpace(request.Password))
    {
        return BadRequest(new
        {
            message = "Email and password are required."
        });
    }

    var email = request.Email.Trim().ToLowerInvariant();

    var user = await _context.Users
        .FirstOrDefaultAsync(u => u.Email == email);

    if (user == null)
    {
        return Unauthorized(new
        {
            message = "Invalid email and password"
        });
    }

    bool isPasswordValid = _passwordService.VerifyPassword(
        request.Password,
        user.PasswordHash
    );

    if (!isPasswordValid)
    {
        return Unauthorized(new
        {
            message = "Invalid email and password"
        });
    }

    var token = _jwtService.GenerateToken(user);

    return Ok(new AuthResponse
    {
        Id = user.Id,
        FullName = user.FullName,
        Email = user.Email,
        Role = user.Role,
        Token = token
    });
}
}
}