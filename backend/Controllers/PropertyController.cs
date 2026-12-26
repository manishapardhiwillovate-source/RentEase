using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RentEase.Data;
using RentEase.Models;

namespace RentEase.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PropertyController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public PropertyController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Property
        [HttpGet]
        public async Task<IActionResult> GetProperties()
        {
            var properties = await _context.Properties.ToListAsync();

            return Ok(properties);
        }

        // GET: api/Property/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetProperty(int id)
        {
            var property = await _context.Properties
                .FirstOrDefaultAsync(p => p.Id == id);

            if (property == null)
            {
                return NotFound("Property not found");
            }

            return Ok(property);
        }

        // POST: api/Property
        [HttpPost]
        public async Task<IActionResult> AddProperty(Property property)
        {
            property.Id = 0;

            _context.Properties.Add(property);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetProperty),
                new { id = property.Id },
                property
            );
        }

        // PUT: api/Property/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateProperty(
            int id, Property updatedProperty)
        {
            var property = await _context.Properties
                .FirstOrDefaultAsync(p => p.Id == id);

            if (property == null)
            {
                return NotFound("Property not found");
            }

            property.Title = updatedProperty.Title;
            property.City = updatedProperty.City;
            property.Address = updatedProperty.Address;
            property.Price = updatedProperty.Price;
            property.Bedrooms = updatedProperty.Bedrooms;
            property.PropertyType = updatedProperty.PropertyType;
            property.Image = updatedProperty.Image;

            await _context.SaveChangesAsync();

            return Ok(property);
        }

        // DELETE: api/Property/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProperty(int id)
        {
            var property = await _context.Properties
                .FirstOrDefaultAsync(p => p.Id == id);

            if (property == null)
            {
                return NotFound("Property not found");
            }

            _context.Properties.Remove(property);

            await _context.SaveChangesAsync();

            return Ok("Property deleted successfully");
        }
    }
}
