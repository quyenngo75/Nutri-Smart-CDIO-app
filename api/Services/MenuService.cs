using NutriSmart.Models;

namespace NutriSmart.Services;

public class MenuService
{
    public Meal[] Sample() =>
    [
        new("Bánh mì nấm", 12000, 350),
        new("Cơm đậu hũ sốt cà", 18000, 520),
        new("Bún chay", 18000, 410)
    ];
}
