using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Ejercicio_ParcialII.Models
{
    public class Producto
    {
        [Key]
        public int IdProducto { get; set; }

        [Required]
        [StringLength(50)]
        public string CodigoProducto { get; set; }

        [Required]
        [StringLength(100)]
        public string Nombre { get; set; }

        [Required]
        [StringLength(500)]
        public string Descripcion { get; set; }

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal Precio { get; set; }

        [Required]
        public int Stock { get; set; }

        [Required]
        public int IdTipoProducto { get; set; }

        [Required]
        public int IdOrigen { get; set; }

        // Propiedades de navegación
        public virtual TipoProducto TipoProducto { get; set; }
        public virtual OrigenProducto OrigenProducto { get; set; }
    }
}