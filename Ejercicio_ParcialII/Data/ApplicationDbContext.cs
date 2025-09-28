using Ejercicio_ParcialII.Models;
using Ejercicio_ParcialII.Models;
using Microsoft.EntityFrameworkCore;

namespace Ejercicio_ParcialII.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
        {
        }

        public DbSet<Producto> Productos { get; set; }
        public DbSet<TipoProducto> TiposProducto { get; set; }
        public DbSet<OrigenProducto> OrigenesProducto { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Producto>()
                .HasIndex(p => p.CodigoProducto)
                .IsUnique();
        }
    }
}