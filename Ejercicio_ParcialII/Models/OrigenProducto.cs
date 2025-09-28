using Ejercicio_ParcialII.Models;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace Ejercicio_ParcialII.Models
{
    public class OrigenProducto
    {
        [Key]
        public int IdOrigen { get; set; }

        [Required]
        [StringLength(100)]
        public string NombreOrigen { get; set; }

        public virtual ICollection<Producto> Productos { get; set; }
    }
}
