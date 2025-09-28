using Ejercicio_ParcialII.Models;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace Ejercicio_ParcialII.Models
{
    public class TipoProducto
    {
        [Key]
        public int IdTipoProducto { get; set; }

        [Required]
        [StringLength(100)]
        public string NombreTipo { get; set; }

        public virtual ICollection<Producto> Productos { get; set; }
    }
}