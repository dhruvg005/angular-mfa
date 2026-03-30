using Microsoft.AspNetCore.StaticFiles;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddResponseCompression(options =>
{
    options.EnableForHttps = true;
});

var app = builder.Build();

app.UseResponseCompression();

var contentTypeProvider = new FileExtensionContentTypeProvider();
contentTypeProvider.Mappings[".mjs"] = "application/javascript";

var wwwRoot = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot");

app.Use(async (context, next) =>
{
    var requestFile = context.Request.Path.Value?.TrimStart('/') ?? string.Empty;
    var filePath = Path.GetFullPath(Path.Combine(wwwRoot, requestFile));

    // Path traversal guard
    if (!filePath.StartsWith(wwwRoot, StringComparison.OrdinalIgnoreCase))
    {
        context.Response.StatusCode = StatusCodes.Status400BadRequest;
        return;
    }

    if (File.Exists(filePath))
    {
        if (!contentTypeProvider.TryGetContentType(filePath, out var contentType))
            contentType = "application/octet-stream";

        context.Response.ContentType = contentType;

        // Cache hashed assets for 1 year; never cache index.html
        if (requestFile.Contains('.') && !requestFile.EndsWith(".html"))
            context.Response.Headers.CacheControl = "public, max-age=31536000, immutable";
        else
            context.Response.Headers.CacheControl = "no-cache, no-store";

        await context.Response.SendFileAsync(filePath);
        return;
    }

    // SPA fallback — serve index.html for all unmatched routes (Angular routing)
    var indexPath = Path.Combine(wwwRoot, "index.html");
    if (File.Exists(indexPath))
    {
        context.Response.ContentType = "text/html; charset=utf-8";
        context.Response.Headers.CacheControl = "no-cache, no-store";
        await context.Response.SendFileAsync(indexPath);
        return;
    }

    await next(context);
});

app.Run();
