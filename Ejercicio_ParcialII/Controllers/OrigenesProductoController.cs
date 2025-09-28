using Ejercicio_ParcialII.Data;
using Ejercicio_ParcialII.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Ejercicio_ParcialII.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrigenesProductoController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public OrigenesProductoController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/OrigenesProducto
        [HttpGet]
        public async Task<ActionResult<IEnumerable<OrigenProducto>>> GetOrigenesProducto()
        {
            return await _context.OrigenesProducto.ToListAsync();
        }

        // GET: api/OrigenesProducto/5
        [HttpGet("{id}")]
        public async Task<ActionResult<OrigenProducto>> GetOrigenProducto(int id)
        {
            var origenProducto = await _context.OrigenesProducto.FindAsync(id);

            if (origenProducto == null)
            {
                return NotFound();
            }

            return origenProducto;
        }

        // PUT: api/OrigenesProducto/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutOrigenProducto(int id, OrigenProducto origenProducto)
        {
            if (id != origenProducto.IdOrigen)
            {
                return BadRequest();
            }

            _context.Entry(origenProducto).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!OrigenProductoExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/OrigenesProducto
        [HttpPost]
        public async Task<ActionResult<OrigenProducto>> PostOrigenProducto(OrigenProducto origenProducto)
        {
            _context.OrigenesProducto.Add(origenProducto);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetOrigenProducto", new { id = origenProducto.IdOrigen }, origenProducto);
        }

        // DELETE: api/OrigenesProducto/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteOrigenProducto(int id)
        {
            var origenProducto = await _context.OrigenesProducto.FindAsync(id);
            if (origenProducto == null)
            {
                return NotFound();
            }

            _context.OrigenesProducto.Remove(origenProducto);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool OrigenProductoExists(int id)
        {
            return _context.OrigenesProducto.Any(e => e.IdOrigen == id);
        }
    }
}