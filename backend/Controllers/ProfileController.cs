
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace RentEase.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ProfileController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetProfile()
        {
            return Ok(new
            {
                message = "Protected API accessed successfully!",
                userId = User.FindFirst(
                    ClaimTypes.NameIdentifier)?.Value,
                name = User.Identity?.Name,
                email = User.FindFirst(
                    ClaimTypes.Email)?.Value,
                role = User.FindFirst(
                    ClaimTypes.Role)?.Value
            });
        }
    }
}