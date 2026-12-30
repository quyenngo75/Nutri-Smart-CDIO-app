using Microsoft.AspNetCore.Mvc;
using NutriSmart.Services;

namespace NutriSmart.Controllers;

[ApiController]
[Route("api/menu")]
public class MenuController(MenuService menus) : ControllerBase
{
    [HttpGet("sample")]
    public IActionResult Sample() => Ok(new
    {
        budgetVnd = 60000,
        updatedAt = "2026-12-30",
        meals = menus.Sample()
    });
}
