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
    public class TiposProductoController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public TiposProductoController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/TiposProducto
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TipoProducto>>> GetTiposProducto()
        {
            return await _context.TiposProducto.ToListAsync();
        }

        // GET: api/TiposProducto/5
        [HttpGet("{id}")]
        public async Task<ActionResult<TipoProducto>> GetTipoProducto(int id)
        {
            var tipoProducto = await _context.TiposProducto.FindAsync(id);

            if (tipoProducto == null)
            {
                return NotFound();
            }

            return tipoProducto;
        }

        // PUT: api/TiposProducto/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutTipoProducto(int id, TipoProducto tipoProducto)
        {
            if (id != tipoProducto.IdTipoProducto)
            {
                return BadRequest();
            }

            _context.Entry(tipoProducto).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!TipoProductoExists(id))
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

        // POST: api/TiposProducto
        [HttpPost]
        public async Task<ActionResult<TipoProducto>> PostTipoProducto(TipoProducto tipoProducto)
        {
            _context.TiposProducto.Add(tipoProducto);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetTipoProducto", new { id = tipoProducto.IdTipoProducto }, tipoProducto);
        }

        // DELETE: api/TiposProducto/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTipoProducto(int id)
        {
            var tipoProducto = await _context.TiposProducto.FindAsync(id);
            if (tipoProducto == null)
            {
                return NotFound();
            }

            _context.TiposProducto.Remove(tipoProducto);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool TipoProductoExists(int id)
        {
            return _context.TiposProducto.Any(e => e.IdTipoProducto == id);
        }
    }
}